import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const canvasHandler = new Hono()
  .get(
    '/canvas/data_series',
    tbValidator(
      'query',
      Type.Object({
        canvas_id: Type.Optional(Type.String({ examples: ['{{canvas_id}}'] })),
        ending_at: Type.Optional(Type.String({ examples: ['2018-05-30T23:59:59-5:00'] })),
        starting_at: Type.Optional(Type.String({ examples: ['2018-05-28T23:59:59-5:00'] })),
        length: Type.Optional(Type.String({ examples: ['10'] })),
        include_variant_breakdown: Type.Optional(Type.String({ examples: ['true'] })),
        include_step_breakdown: Type.Optional(Type.String({ examples: ['true'] })),
        include_deleted_step_data: Type.Optional(Type.String({ examples: ['true'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/canvas/data_summary',
    tbValidator(
      'query',
      Type.Object({
        canvas_id: Type.Optional(Type.String({ examples: ['{{canvas_id}}'] })),
        ending_at: Type.Optional(Type.String({ examples: ['2018-05-30T23:59:59-5:00'] })),
        starting_at: Type.Optional(Type.String({ examples: ['2018-05-28T23:59:59-5:00'] })),
        length: Type.Optional(Type.String({ examples: ['5'] })),
        include_variant_breakdown: Type.Optional(Type.String({ examples: ['true'] })),
        include_step_breakdown: Type.Optional(Type.String({ examples: ['true'] })),
        include_deleted_step_data: Type.Optional(Type.String({ examples: ['true'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/canvas/details',
    tbValidator(
      'query',
      Type.Object({
        canvas_id: Type.Optional(Type.String({ examples: ['{{canvas_identifier}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/canvas/list',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(Type.String({ examples: ['1'] })),
        include_archived: Type.Optional(Type.String({ examples: ['false'] })),
        sort_direction: Type.Optional(Type.String({ examples: ['desc'] })),
        'last_edit.time[gt]': Type.Optional(
          Type.String({ examples: ['2020-06-28T23:59:59-5:00'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/canvas/trigger/schedule/create',
    tbValidator(
      'json',
      Type.Object({
        audience: Type.Optional(
          Type.Object({
            AND: Type.Optional(
              Type.Array(
                Type.Object({
                  custom_attribute: Type.Optional(
                    Type.Object({
                      comparison: Type.Optional(Type.String({ examples: ['equals'] })),
                      custom_attribute_name: Type.Optional(
                        Type.String({ examples: ['eye_color'] }),
                      ),
                      value: Type.Optional(Type.String({ examples: ['blue'] })),
                    }),
                  ),
                }),
              ),
            ),
          }),
        ),
        broadcast: Type.Optional(Type.Boolean({ examples: [false] })),
        canvas_entry_properties: Type.Optional(Type.Object({})),
        canvas_id: Type.Optional(Type.String({ examples: ['canvas_identifier'] })),
        recipients: Type.Optional(
          Type.Array(
            Type.Object({
              canvas_entry_properties: Type.Optional(Type.Object({})),
              external_user_id: Type.Optional(
                Type.String({ examples: ['external_user_identifier'] }),
              ),
              trigger_properties: Type.Optional(Type.String({ examples: [''] })),
              user_alias: Type.Optional(Type.String({ examples: ['example_alias'] })),
            }),
          ),
        ),
        schedule: Type.Optional(
          Type.Object({
            at_optimal_time: Type.Optional(Type.Boolean({ examples: [false] })),
            in_local_time: Type.Optional(Type.Boolean({ examples: [false] })),
            time: Type.Optional(Type.String({ examples: [''] })),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
