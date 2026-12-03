import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const programmesHandler = new Hono().get(
  '/programmes',
  tbValidator(
    'query',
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
      initial_letter_strict: Type.Optional(Type.Array(Type.String({ minLength: 1, maxLength: 1 }))),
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
  (c) => { throw new Error('Not implemented') },
)
