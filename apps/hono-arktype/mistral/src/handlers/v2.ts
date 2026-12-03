import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ListSortDirectionSchema,
  ListSortFieldSchema,
  ShareRelationSchema,
  RegistrySharingScopeSchema,
  AliasListSchema,
  CreatePromptRequestSchema,
  PromptDefinitionSchema,
  CreateSkillRequestSchema,
  SkillDefinitionSchema,
  VoiceGenderSchema,
  VoiceKindSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/prompts',
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
        'alias?': 'string',
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort.field?': ListSortFieldSchema.describe('Defaults to created_at when omitted.'),
        'sort.direction?': ListSortDirectionSchema.describe(
          'Defaults to descending for timestamp fields and ascending for text fields.',
        ),
        'sort_by?': type('string').describe(
          'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
        ),
        'sort_direction?': type('string').describe(
          'REST-friendly alias for sort.direction. Supported values: asc, desc.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/prompts', sValidator('json', CreatePromptRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/prompts/:prompt_id',
    sValidator('param', type({ prompt_id: 'string' })),
    sValidator(
      'query',
      type({
        'version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'alias?': 'string',
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/prompts/:prompt_id', sValidator('param', type({ prompt_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v2/prompts/:prompt_id',
    sValidator('param', type({ prompt_id: 'string' })),
    sValidator(
      'json',
      type({
        'title?': type('string | null').describe('Display title.'),
        'description?': type('string | null').describe('Display description.'),
        'sharingScope?': type(RegistrySharingScopeSchema)
          .or('null')
          .describe('Registry sharing scope.'),
        'workspaceRelation?': type(ShareRelationSchema)
          .or('null')
          .describe(
            "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
          ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/prompts/:prompt_id/versions',
    sValidator('param', type({ prompt_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/prompts/:prompt_id/versions',
    sValidator('param', type({ prompt_id: 'string' })),
    sValidator(
      'json',
      type({
        definition: PromptDefinitionSchema,
        'notes?': type('string | null').describe('Notes for this version.'),
        'aliases?': type('string[]').describe('Aliases pointing to this version.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/prompts/:prompt_id/versions/:version',
    sValidator(
      'param',
      type({
        prompt_id: 'string',
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/prompts/:prompt_id/versions/:version',
    sValidator(
      'param',
      type({
        prompt_id: 'string',
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'json',
      type({
        'notes?': type('string | null').describe('Notes for this version.'),
        'aliases?': AliasListSchema.describe('Aliases pointing to this version.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/skills',
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageToken?': 'string',
        'alias?': 'string',
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'Projection over each listed Skill. definition.description is the only definition path a list accepts; body and assets are read one skill at a time with GetSkill.',
          ),
        'sort.field?': ListSortFieldSchema.describe('Defaults to created_at when omitted.'),
        'sort.direction?': ListSortDirectionSchema.describe(
          'Defaults to descending for timestamp fields and ascending for text fields.',
        ),
        'sort_by?': type('string').describe(
          'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
        ),
        'sort_direction?': type('string').describe(
          'REST-friendly alias for sort.direction. Supported values: asc, desc.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/skills', sValidator('json', CreateSkillRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/skills/:skill_id',
    sValidator('param', type({ skill_id: 'string' })),
    sValidator(
      'query',
      type({
        'version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'alias?': 'string',
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/skills/:skill_id', sValidator('param', type({ skill_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v2/skills/:skill_id',
    sValidator('param', type({ skill_id: 'string' })),
    sValidator(
      'json',
      type({
        'sharingScope?': type(RegistrySharingScopeSchema)
          .or('null')
          .describe('Registry sharing scope.'),
        'workspaceRelation?': type(ShareRelationSchema)
          .or('null')
          .describe(
            "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
          ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/skills/:skill_id/versions',
    sValidator('param', type({ skill_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/skills/:skill_id/versions',
    sValidator('param', type({ skill_id: 'string' })),
    sValidator(
      'json',
      type({
        definition: SkillDefinitionSchema,
        'notes?': type('string | null').describe('Notes for this version.'),
        'aliases?': type('string[]').describe('Aliases pointing to this version.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/skills/:skill_id/versions/:version',
    sValidator(
      'param',
      type({
        skill_id: 'string',
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/skills/:skill_id/versions/:version',
    sValidator(
      'param',
      type({
        skill_id: 'string',
        version: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'json',
      type({
        'notes?': type('string | null').describe('Notes for this version.'),
        'aliases?': AliasListSchema.describe('Aliases pointing to this version.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/voices',
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Maximum number of voices to return'),
        'page_token?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor returned as next_page_token by the previous page'),
        'type?': type("'all' | 'custom' | 'preset'").describe(
          'Filter the voices between customs and presets',
        ),
        'gender?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type(VoiceGenderSchema).array()).and(type('unknown[] <= 3')),
                  ),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Keep voices matching any of these genders'),
          ).or('null'),
        ),
        'language?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type(
                        type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 12 || ctx.mustBe('at most 12 characters'),
                        ),
                      ).array(),
                    ).and(type('unknown[] <= 16')),
                  ),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Keep voices supporting any of these languages'),
          ).or('null'),
        ),
        'query?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Case-insensitive match on voice name'),
        'kind?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  VoiceKindSchema,
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Keep voices cloned with this technology'),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
