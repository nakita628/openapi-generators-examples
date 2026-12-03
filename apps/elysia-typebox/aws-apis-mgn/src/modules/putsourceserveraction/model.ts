import { t, type UnwrapSchema } from 'elysia'
import {
  SsmExternalParameterSchema,
  SsmParameterStoreParametersSchema,
} from '../../components/schemas'

export const PutsourceserveractionModel = {
  PutSourceServerActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutSourceServerActionBody: t.Object({
    actionID: t.String({
      pattern: '[0-9a-zA-Z]$',
      minLength: 1,
      maxLength: 64,
      description: 'Source server post migration custom action ID.',
    }),
    actionName: t.String({
      pattern: '^[^\\s\\x00]( *[^\\s\\x00])*$',
      minLength: 1,
      maxLength: 256,
      description: 'Source server post migration custom action name.',
    }),
    active: t.Optional(
      t.Boolean({ description: 'Source server post migration custom action active status.' }),
    ),
    category: t.Optional(
      t.UnionEnum(
        [
          'DISASTER_RECOVERY',
          'OPERATING_SYSTEM',
          'LICENSE_AND_SUBSCRIPTION',
          'VALIDATION',
          'OBSERVABILITY',
          'SECURITY',
          'NETWORKING',
          'CONFIGURATION',
          'BACKUP',
          'OTHER',
        ],
        { description: 'Source server post migration custom action category.', default: undefined },
      ),
    ),
    description: t.Optional(
      t.String({
        pattern: "^[0-9a-zA-Z ():/.,'-_#*; ]*$",
        minLength: 0,
        maxLength: 256,
        description: 'Source server post migration custom action description.',
      }),
    ),
    documentIdentifier: t.String({
      minLength: 0,
      maxLength: 256,
      description: 'Source server post migration custom action document identifier.',
    }),
    documentVersion: t.Optional(
      t.String({
        pattern: '^(\\$DEFAULT|\\$LATEST|[0-9]+)$',
        description: 'Source server post migration custom action document version.',
      }),
    ),
    externalParameters: t.Optional(
      t.Record(t.String(), SsmExternalParameterSchema, {
        minProperties: 0,
        maxProperties: 20,
        description: 'Source server post migration custom action external parameters.',
      }),
    ),
    mustSucceedForCutover: t.Optional(
      t.Boolean({
        description: 'Source server post migration custom action must succeed for cutover.',
      }),
    ),
    order: t.Integer({
      minimum: 1001,
      maximum: 10000,
      description: 'Source server post migration custom action order.',
    }),
    parameters: t.Optional(
      t.Record(t.String(), SsmParameterStoreParametersSchema, {
        minProperties: 0,
        maxProperties: 20,
        description: 'Source server post migration custom action parameters.',
      }),
    ),
    sourceServerID: t.String({
      pattern: '^s-[0-9a-zA-Z]{17}$',
      minLength: 19,
      maxLength: 19,
      description: 'Source server ID.',
    }),
    timeoutSeconds: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Source server post migration custom action timeout in seconds.',
      }),
    ),
  }),
} as const

export type PutsourceserveractionModel = {
  [k in keyof typeof PutsourceserveractionModel]: UnwrapSchema<
    (typeof PutsourceserveractionModel)[k]
  >
}
