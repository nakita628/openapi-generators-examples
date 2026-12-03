import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateOrganizationTailnetRequestSchema } from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:organization/tailnets',
    tbValidator('param', Type.Object({ organization: Type.String({ examples: ['-'] }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization/tailnets',
    tbValidator('param', Type.Object({ organization: Type.String({ examples: ['-'] }) })),
    tbValidator('json', CreateOrganizationTailnetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
