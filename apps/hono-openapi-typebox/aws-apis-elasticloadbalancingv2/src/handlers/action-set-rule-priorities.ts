import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RuleNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  PriorityInUseExceptionSchema,
  RuleArnSchema,
  SetRulePrioritiesOutputSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const actionSetRulePrioritiesHandler = new Hono()
  .get(
    '/#Action=SetRulePriorities',
    describeRoute({
      operationId: 'GET_SetRulePriorities',
      description:
        '<p>Sets the priorities of the specified rules.</p> <p>You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SetRulePrioritiesOutputSchema)) },
          },
        },
        '480': {
          description: 'RuleNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(RuleNotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'PriorityInUseException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(PriorityInUseExceptionSchema)) },
          },
        },
        '482': {
          description: 'OperationNotPermittedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          RulePriorities: Type.Array(
            Type.Object(
              {
                RuleArn: Type.Optional(
                  Type.Intersect([
                    RuleArnSchema,
                    Type.Any({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
                  ]),
                ),
                Priority: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 1,
                          () => 'must be >= 1',
                        ),
                        (value) => Number(value) <= 50000,
                        () => 'must be <= 50000',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Any({ description: 'The rule priority.' }),
                  ]),
                ),
              },
              { description: 'Information about the priorities for the rules for a listener.' },
            ),
          ),
          Action: Type.Literal('SetRulePriorities'),
          Version: Type.Literal('2015-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=SetRulePriorities',
    describeRoute({
      operationId: 'POST_SetRulePriorities',
      description:
        '<p>Sets the priorities of the specified rules.</p> <p>You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SetRulePrioritiesOutputSchema)) },
          },
        },
        '480': {
          description: 'RuleNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(RuleNotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'PriorityInUseException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(PriorityInUseExceptionSchema)) },
          },
        },
        '482': {
          description: 'OperationNotPermittedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('SetRulePriorities'),
          Version: Type.Literal('2015-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
