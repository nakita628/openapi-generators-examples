import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { StorySchema } from '../components'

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

export const storiesHandler = new Hono()
  .get(
    '/stories',
    describeRoute({
      operationId: 'get_stories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ stories: Type.Optional(Type.Array(StorySchema)) }),
                ),
              ),
            },
          },
          description: 'The stories and paging data.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'List stories',
      tags: ['stories'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort_by: Type.Optional(Type.String({ default: 'date' })),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          device_pixel_ratio: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stories',
    describeRoute({
      operationId: 'submit_story',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StorySchema)) } },
          description: 'The new story.',
        },
        '400': { description: 'Missing or invalid parameters.' },
      },
      summary: 'Submit a story',
      tags: ['stories'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          content: Type.String({ description: 'The content of the story.' }),
          device_pixel_ratio: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          photo_ids: Type.Optional(
            Type.String({
              description:
                'A comma separated list of the IDs of the photos that should be attached to this story.',
            }),
          ),
          sharing: Type.String({
            description:
              'Must be set to one of the following two options: public, members <br /><br /> When sharing is set to public, anyone will be able to view the story. When sharing is set to members, only other members will be able to view the story.\n',
          }),
          title: Type.String({ maxLength: 80, description: 'The title of the story.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stories/:story_id',
    describeRoute({
      operationId: 'get_story',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StorySchema)) } },
          description: 'The story.',
        },
        '403': { description: 'Story is only visible to members.' },
        '404': { description: 'Story not found.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Retrieve a story',
      tags: ['stories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ story_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          device_pixel_ratio: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stories/:story_id/like',
    describeRoute({
      operationId: 'like_story',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StorySchema)) } },
          description: 'The updated story.',
        },
        '404': { description: 'Story not found.' },
      },
      summary: 'Like a story',
      tags: ['stories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ story_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          device_pixel_ratio: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stories/:story_id/unlike',
    describeRoute({
      operationId: 'unlike_story',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StorySchema)) } },
          description: 'The updated story.',
        },
        '404': { description: 'Story not found.' },
      },
      summary: 'Unlike a story',
      tags: ['stories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ story_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          device_pixel_ratio: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stories/:story_id/viewed',
    describeRoute({
      description:
        'Records every time a user views the full story (and not just a preview or snippet),',
      operationId: 'viewed_story',
      responses: {
        '200': { description: 'Story view was recorded.' },
        '404': { description: 'Story not found.' },
      },
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
      summary: 'Record story viewed',
      tags: ['stories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ story_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
