import { t, type UnwrapSchema } from 'elysia'
import { EndpointDetailsSchema, StringSchema } from '../../components/schemas'

export const DataflowendpointgroupModel = {
  ListDataflowEndpointGroupsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9-/+_.=]+$', minLength: 3, maxLength: 1000 }),
    ),
  }),
  ListDataflowEndpointGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDataflowEndpointGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDataflowEndpointGroupBody: t.Object({
    contactPostPassDurationSeconds: t.Optional(
      t.Integer({
        minimum: 120,
        maximum: 480,
        description:
          'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
      }),
    ),
    contactPrePassDurationSeconds: t.Optional(
      t.Integer({
        minimum: 120,
        maximum: 480,
        description:
          'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
      }),
    ),
    endpointDetails: t.Array(EndpointDetailsSchema, {
      minItems: 0,
      maxItems: 500,
      description: 'Endpoint details of each endpoint in the dataflow endpoint group.',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, { description: 'Tags of a dataflow endpoint group.' }),
    ),
  }),
  GetDataflowEndpointGroupParams: t.Object({
    dataflowEndpointGroupId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  GetDataflowEndpointGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDataflowEndpointGroupParams: t.Object({
    dataflowEndpointGroupId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  DeleteDataflowEndpointGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DataflowendpointgroupModel = {
  [k in keyof typeof DataflowendpointgroupModel]: UnwrapSchema<
    (typeof DataflowendpointgroupModel)[k]
  >
}
