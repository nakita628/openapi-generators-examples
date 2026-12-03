import { t, type UnwrapSchema } from 'elysia'

export const V3Model = {
  downloadReportParams: t.Object({
    file_id: t.String({ example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab' }),
  }),
  downloadReportResponse401: t.Object({
    detail: t.Optional(t.String({ example: 'You did not provide correct credentials.' })),
    instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
    title: t.Optional(t.String({ example: 'Unauthorized' })),
    type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#unauthorized' })),
  }),
  downloadReportResponse404: t.Object({
    detail: t.Optional(
      t.String({
        example:
          'Report aaaaaaaa-bbbb-cccc-dddd-0123456789ab does not exist, or you do not have access.',
      }),
    ),
    instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
    title: t.Optional(t.String({ example: 'Invalid report ID' })),
    type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#not-found' })),
  }),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
