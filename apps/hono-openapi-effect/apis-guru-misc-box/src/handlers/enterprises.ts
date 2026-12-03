import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ClientErrorSchema, DevicePinnersSchema } from '../components'

export const enterprisesHandler = new Hono().get(
  '/enterprises/:enterprise_id/device_pinners',
  describeRoute({
    description:
      'Retrieves all the device pins within an enterprise.\n\nThe user must have admin privileges, and the application\nneeds the "manage enterprise" scope to make this call.',
    operationId: 'get_enterprises_id_device_pinners',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(DevicePinnersSchema)) },
        },
        description: 'Returns a list of device pins for a given enterprise.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
        description: 'An unexpected client error.',
      },
    },
    summary: 'List enterprise device pins',
    tags: ['Device pinners'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ enterprise_id: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        marker: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isLessThanOrEqualToBigInt(1000n),
          ),
        ),
        direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
