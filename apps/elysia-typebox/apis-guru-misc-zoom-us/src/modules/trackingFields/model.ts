import { t, type UnwrapSchema } from 'elysia'

export const TrackingFieldsModel = {
  trackingfieldListResponse200: t.Object({
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of all records available across pages',
      }),
    ),
    tracking_fields: t.Optional(
      t.Array(
        t.Intersect([
          t.Object({ id: t.Optional(t.String({ description: 'ID of Tracking Field' })) }),
          t.Object(
            {
              field: t.Optional(t.String({ description: 'Label/ Name for the tracking field.' })),
              recommended_values: t.Optional(
                t.Array(t.String(), { description: 'Array of recommended values' }),
              ),
              required: t.Optional(t.Boolean({ description: 'Tracking Field Required' })),
              visible: t.Optional(t.Boolean({ description: 'Tracking Field Visible' })),
            },
            { title: 'Tracking Field', description: 'Tracking Field' },
          ),
        ]),
        { description: 'Array of Tracking Fields' },
      ),
    ),
  }),
  trackingfieldCreateBody: t.Object(
    {
      field: t.Optional(t.String({ description: 'Label/ Name for the tracking field.' })),
      recommended_values: t.Optional(
        t.Array(t.String(), { description: 'Array of recommended values' }),
      ),
      required: t.Optional(t.Boolean({ description: 'Tracking Field Required' })),
      visible: t.Optional(t.Boolean({ description: 'Tracking Field Visible' })),
    },
    { title: 'Tracking Field', description: 'Tracking Field' },
  ),
  trackingfieldCreateResponse201: t.Intersect([
    t.Object({ id: t.Optional(t.String({ description: 'Tracking Field ID' })) }),
    t.Object(
      {
        field: t.Optional(t.String({ description: 'Label/ Name for the tracking field.' })),
        recommended_values: t.Optional(
          t.Array(t.String(), { description: 'Array of recommended values' }),
        ),
        required: t.Optional(t.Boolean({ description: 'Tracking Field Required' })),
        visible: t.Optional(t.Boolean({ description: 'Tracking Field Visible' })),
      },
      { title: 'Tracking Field', description: 'Tracking Field' },
    ),
  ]),
  trackingfieldGetParams: t.Object({ fieldId: t.String() }),
  trackingfieldGetResponse200: t.Intersect([
    t.Object({ id: t.Optional(t.String({ description: 'Tracking Field ID' })) }),
    t.Object(
      {
        field: t.Optional(t.String({ description: 'Label/ Name for the tracking field.' })),
        recommended_values: t.Optional(
          t.Array(t.String(), { description: 'Array of recommended values' }),
        ),
        required: t.Optional(t.Boolean({ description: 'Tracking Field Required' })),
        visible: t.Optional(t.Boolean({ description: 'Tracking Field Visible' })),
      },
      { title: 'Tracking Field', description: 'Tracking Field' },
    ),
  ]),
  trackingfieldDeleteParams: t.Object({ fieldId: t.String() }),
  trackingfieldUpdateParams: t.Object({ fieldId: t.String() }),
  trackingfieldUpdateBody: t.Object(
    {
      field: t.Optional(t.String({ description: 'Label/ Name for the tracking field.' })),
      recommended_values: t.Optional(
        t.Array(t.String(), { description: 'Array of recommended values' }),
      ),
      required: t.Optional(t.Boolean({ description: 'Tracking Field Required' })),
      visible: t.Optional(t.Boolean({ description: 'Tracking Field Visible' })),
    },
    { title: 'Tracking Field', description: 'Tracking Field' },
  ),
} as const

export type TrackingFieldsModel = {
  [k in keyof typeof TrackingFieldsModel]: UnwrapSchema<(typeof TrackingFieldsModel)[k]>
}
