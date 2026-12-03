import { t, type UnwrapSchema } from 'elysia'
import {
  LoRaWANUpdateGatewayTaskCreateSchema,
  TagSchema,
  UpdateDataSourceSchema,
} from '../../components/schemas'

export const WirelessGatewayTaskDefinitionsModel = {
  ListWirelessGatewayTaskDefinitionsQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 250,
        description: 'The maximum number of results to return in this operation.',
      }),
    ),
    nextToken: t.Optional(t.String({ maxLength: 4096 })),
    taskDefinitionType: t.Optional(t.Literal('UPDATE')),
  }),
  ListWirelessGatewayTaskDefinitionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWirelessGatewayTaskDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWirelessGatewayTaskDefinitionBody: t.Object({
    AutoCreateTasks: t.Boolean({
      description:
        'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
    }),
    Name: t.Optional(
      t.String({ minLength: 1, maxLength: 2048, description: 'The name of the new resource.' }),
    ),
    Update: t.Optional(
      t.Object(
        {
          UpdateDataSource: t.Optional(t.Intersect([UpdateDataSourceSchema, t.Unknown()])),
          UpdateDataRole: t.Optional(t.Intersect([UpdateDataSourceSchema, t.Unknown()])),
          LoRaWAN: t.Optional(t.Intersect([LoRaWANUpdateGatewayTaskCreateSchema, t.Unknown()])),
        },
        { description: 'UpdateWirelessGatewayTaskCreate object.' },
      ),
    ),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      }),
    ),
  }),
  GetWirelessGatewayTaskDefinitionParams: t.Object({
    Id: t.String({
      pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
      maxLength: 36,
    }),
  }),
  GetWirelessGatewayTaskDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteWirelessGatewayTaskDefinitionParams: t.Object({
    Id: t.String({
      pattern: '[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}',
      maxLength: 36,
    }),
  }),
  DeleteWirelessGatewayTaskDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type WirelessGatewayTaskDefinitionsModel = {
  [k in keyof typeof WirelessGatewayTaskDefinitionsModel]: UnwrapSchema<
    (typeof WirelessGatewayTaskDefinitionsModel)[k]
  >
}
