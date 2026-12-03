import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ActionStartedDTOSchema } from '../components'

export const macrosHandler = new Hono().post(
  '/macros/:macroId/run',
  describeRoute({
    description:
      'Runs a specified macro on a specified list of items ("list" variable in the macro code). The list of items can be empty if the macro doesn\'t use it. Additional custom parameters can be provided to the macro when necessary ("params" variable in the macro code).\n\n <BR>Note: Macros that support parameters can be also run from GUI (Views in Home Portal),so they should also handle the empty parameters map (e.g. by defining default values when parameters are not provided).',
    operationId: 'run',
    responses: {
      default: {
        content: {
          'application/vnd.xtrf-v1+json;charset=UTF-8': {
            examples: {
              ref: {
                description: 'ref',
                value:
                  '/home-api/assets/examples/macros/runMacroSynchronouslyWithParametersWithoutIds.json#responseBody',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(ActionStartedDTOSchema)),
          },
        },
        description: 'Success',
      },
    },
    summary: 'Executes a macro.',
    tags: ['Macros'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        macroId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
