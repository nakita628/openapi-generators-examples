import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:org_id/groups',
    tbValidator('param', Type.Object({ org_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/groups',
    tbValidator('param', Type.Object({ org_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'Name of the group' }),
          description: Type.Optional(
            Type.String({ description: 'Description to describe the group' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/groups/:group_id',
    tbValidator(
      'param',
      Type.Object({ org_id: Type.String(), group_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/groups/:group_id',
    tbValidator(
      'param',
      Type.Object({ org_id: Type.String(), group_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/usage_export_job',
    tbValidator('param', Type.Object({ org_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          start: Type.String({
            format: 'date-time',
            description:
              'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
          }),
          end: Type.String({
            format: 'date-time',
            description:
              'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
          }),
          shared_org_ids: Type.Optional(
            Type.Array(
              Type.String({
                format: 'uuid',
                description:
                  'Additional shared org IDs to to include data for in the generated usage export.',
              }),
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/usage_export_job/:usage_export_job_id',
    tbValidator(
      'param',
      Type.Object({ org_id: Type.String(), usage_export_job_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
