import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  WarninglistIdSchema,
  WarninglistListResponseResponse,
  WarninglistToggleEnabledResponseResponse,
  WarninglistResponseResponse,
  WarninglistMatchListResponseResponse,
  UpdateWarninglistsResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

export const warninglistsHandler = new Hono()
  .get(
    '/warninglists',
    describeRoute({
      summary: 'Get a list of warninglists',
      operationId: 'getWarninglists',
      tags: ['Warninglists'],
      responses: {
        '200': WarninglistListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists',
    describeRoute({
      summary: 'Search warninglists',
      operationId: 'searchWarninglists',
      tags: ['Warninglists'],
      responses: {
        '200': WarninglistListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Search term to be used to match warninglists name, description or type.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/toggleEnable',
    describeRoute({
      summary: 'Enable/disable warninglists',
      operationId: 'toggleEnableWarninglist',
      tags: ['Warninglists'],
      responses: {
        '200': WarninglistToggleEnabledResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Union([
              WarninglistIdSchema,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(WarninglistIdSchema)),
              ),
            ]),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ jsonSchemaExamples: ['%search term%'] }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['%search term%'] })),
                ),
              ),
            ]),
          ),
          enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/warninglists/view/:warninglistId',
    describeRoute({
      summary: 'Get warninglist by ID',
      operationId: 'getWarninglistById',
      tags: ['Warninglists'],
      responses: {
        '200': WarninglistResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ warninglistId: WarninglistIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/checkValue',
    describeRoute({
      summary: 'Check if a list of values matches any warninglists',
      operationId: 'checkValueWarninglistsMatches',
      tags: ['Warninglists'],
      responses: {
        '200': WarninglistMatchListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['10.128.0.2'] })),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/update',
    describeRoute({
      summary: 'Update warninglists',
      operationId: 'updateWarninglists',
      tags: ['Warninglists'],
      responses: {
        '200': UpdateWarninglistsResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
