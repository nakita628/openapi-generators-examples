import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, NitroSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const programmesHandler = new Hono().get(
  '/programmes',
  describeRoute({
    description:
      'Fetch metadata about Programmes (brands, series, episodes, clips). By applying different filter restrictions this feed can be used in many ways, for example to retrieve all series belonging to a brand, all the episodes and/or clips for a specific series, or any TLEO objects for a masterbrand. Other filters permit restricting to specific formats and/or genres, and you can request specific versions (for example Signed or Audio-Described). Parameters may be combined in any way suitable for your application.',
    operationId: 'listProgrammes',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
        },
        description: 'Nitro response',
      },
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'Start here for programmes metadata: Brands, Series, Episodes and Clips',
    tags: ['feeds'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        sort: Type.Optional(
          Type.Union([
            Type.Literal('group_position'),
            Type.Literal('pid'),
            Type.Literal('position'),
            Type.Literal('promotion'),
            Type.Literal('release_date'),
            Type.Literal('relevance'),
            Type.Literal('scheduled_start'),
            Type.Literal('strict_title'),
            Type.Literal('title'),
            Type.Literal('tree'),
          ]),
        ),
        sort_direction: Type.Optional(
          Type.Union([Type.Literal('ascending'), Type.Literal('descending')]),
        ),
        mixin: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alternate_images'),
              Type.Literal('ancestor_titles'),
              Type.Literal('availability'),
              Type.Literal('available_simulcasts'),
              Type.Literal('available_versions'),
              Type.Literal('available_webcasts'),
              Type.Literal('contributions'),
              Type.Literal('duration'),
              Type.Literal('genre_groupings'),
              Type.Literal('genre_groups'),
              Type.Literal('images'),
              Type.Literal('is_embeddable'),
              Type.Literal('previous_next'),
              Type.Literal('programme_type'),
              Type.Literal('related_links'),
              Type.Literal('titles'),
              Type.Literal('versions_availability'),
            ]),
          ),
        ),
        audio_described: Type.Optional(
          Type.Array(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        ),
        availability: Type.Optional(
          Type.Array(Type.Union([Type.Literal('available'), Type.Literal('pending')])),
        ),
        availability_entity_type: Type.Optional(
          Type.Array(Type.Union([Type.Literal('episode'), Type.Literal('clip')])),
        ),
        availability_from: Type.Optional(Type.String({ format: 'date-time' })),
        availability_type: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ondemand'),
              Type.Literal('webcast'),
              Type.Literal('simulcast'),
            ]),
          ),
        ),
        children_of: Type.Optional(
          Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
        ),
        descendants_of: Type.Optional(
          Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
        ),
        duration: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('short'), Type.Literal('medium'), Type.Literal('long')]),
          ),
        ),
        entity_type: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('brand'),
              Type.Literal('series'),
              Type.Literal('episode'),
              Type.Literal('clip'),
            ]),
          ),
        ),
        format: Type.Optional(Type.Array(Type.String())),
        genre: Type.Optional(Type.Array(Type.String())),
        group: Type.Optional(
          Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
        ),
        initial_letter: Type.Optional(Type.String({ minLength: 1, maxLength: 1 })),
        initial_letter_end: Type.Optional(Type.String({ minLength: 1, maxLength: 1 })),
        initial_letter_start: Type.Optional(Type.String({ minLength: 1, maxLength: 1 })),
        initial_letter_strict: Type.Optional(
          Type.Array(Type.String({ minLength: 1, maxLength: 1 })),
        ),
        item: Type.Optional(
          Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
        ),
        master_brand: Type.Optional(Type.Array(Type.String())),
        media_set: Type.Optional(Type.String()),
        media_type: Type.Optional(
          Type.Array(Type.Union([Type.Literal('audio'), Type.Literal('audio_video')])),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        partner_id: Type.Optional(
          Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
        ),
        partner_pid: Type.Optional(
          Type.Array(
            Type.Optional(
              Type.String({
                pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$',
                minLength: 8,
                default: 's0000001',
              }),
            ),
          ),
        ),
        payment_type: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('free'), Type.Literal('bbcstore'), Type.Literal('uscansvod')]),
          ),
        ),
        people: Type.Optional(
          Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
        ),
        pid: Type.Optional(
          Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
        ),
        promoted_for: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        signed: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('exclusive'),
              Type.Literal('inclusive'),
              Type.Literal('exclude'),
            ]),
          ),
        ),
        tag_name: Type.Optional(Type.String()),
        tag_scheme: Type.Optional(Type.String()),
        tleo: Type.Optional(Type.Array(Type.Union([Type.Literal('true'), Type.Literal('false')]))),
        version: Type.Optional(
          Type.Array(Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
        ),
        embargoed: Type.Optional(
          Type.Union([Type.Literal('include'), Type.Literal('exclude'), Type.Literal('only')]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
