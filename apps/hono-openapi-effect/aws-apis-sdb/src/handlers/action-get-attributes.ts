import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { NoSuchDomainSchema, StringSchema, GetAttributesResultSchema } from '../components'

export const actionGetAttributesHandler = new Hono()
  .get(
    '/#Action=GetAttributes',
    describeRoute({
      operationId: 'GET_GetAttributes',
      description:
        '<p> Returns all of the attributes associated with the specified item. Optionally, the attributes returned can be limited to one or more attributes by specifying an attribute name parameter. </p> <p> If the item does not exist on the replica that was accessed for this operation, an empty set is returned. The system does not return an error as it cannot guarantee the item does not exist on other replicas. </p> <note> If GetAttributes is called without being passed any attribute names, all the attributes for the item are returned. </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(GetAttributesResultSchema)) },
          },
        },
        '400': {
          description: 'NoSuchDomain',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(NoSuchDomainSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('GetAttributes'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2009-04-15'),
          Signature: Schema.String,
          DomainName: Schema.String,
          ItemName: Schema.String,
          AttributeNames: Schema.optionalKey(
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
                Schema.Array(
                  (() => {
                    const M0 = StringSchema
                    const M1 = Schema.Unknown
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            ),
          ),
          ConsistentRead: Schema.optionalKey(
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
  .post(
    '/#Action=GetAttributes',
    describeRoute({
      operationId: 'POST_GetAttributes',
      description:
        '<p> Returns all of the attributes associated with the specified item. Optionally, the attributes returned can be limited to one or more attributes by specifying an attribute name parameter. </p> <p> If the item does not exist on the replica that was accessed for this operation, an empty set is returned. The system does not return an error as it cannot guarantee the item does not exist on other replicas. </p> <note> If GetAttributes is called without being passed any attribute names, all the attributes for the item are returned. </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(GetAttributesResultSchema)) },
          },
        },
        '400': {
          description: 'NoSuchDomain',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(NoSuchDomainSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('GetAttributes'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2009-04-15'),
          Signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
