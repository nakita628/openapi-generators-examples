import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PrioritySchema,
  PaginationSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  TooManyRequestsResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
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

export const prioritiesHandler = new Hono().get(
  '/priorities',
  describeRoute({
    tags: ['Priorities'],
    operationId: 'listPriorities',
    description:
      'List existing priorities, in order (most to least severe).\n\nA priority is a label representing the importance and impact of an incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#priorities)\n\nScoped OAuth requires: `priorities.read`\n',
    summary: 'List priorities',
    responses: {
      '200': {
        description: 'A paginated array of priorities.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  PaginationSchema,
                  Type.Object({ priorities: Type.Array(PrioritySchema) }),
                ]),
              ),
            ),
            examples: {
              response: {
                summary: 'Response Example',
                value: {
                  priorities: [
                    {
                      id: 'PSLWBL8',
                      type: 'priority',
                      summary: 'P1',
                      self: 'https://api.pagerduty.com/priorities/PSLWBL8',
                      name: 'P1',
                      description:
                        'Critical issue that warrants public notification and liaison with executive teams',
                    },
                    {
                      id: 'P53ZZH5',
                      type: 'priority',
                      summary: 'P2',
                      self: 'https://api.pagerduty.com/priorities/P53ZZH5',
                      name: 'P2',
                      description:
                        "Critical system issue actively impacting many customers' ability to use the product",
                    },
                    {
                      id: 'PGE9YCZ',
                      type: 'priority',
                      summary: 'P3',
                      self: 'https://api.pagerduty.com/priorities/PGE9YCZ',
                      name: 'P3',
                      description:
                        'Stability or minor customer-impacting issues that require immediate attention from service owners',
                    },
                    {
                      id: 'PVJPWYW',
                      type: 'priority',
                      summary: 'P4',
                      self: 'https://api.pagerduty.com/priorities/PVJPWYW',
                      name: 'P4',
                      description:
                        'Minor issues requiring action, but not affecting customer ability to use the product',
                    },
                    {
                      id: 'P81SUUT',
                      type: 'priority',
                      summary: 'P5',
                      self: 'https://api.pagerduty.com/priorities/P81SUUT',
                      name: 'P5',
                      description:
                        'Cosmetic issues or bugs, not affecting customer ability to use the product',
                    },
                  ],
                  limit: 25,
                  offset: 0,
                  more: false,
                  total: null,
                },
              },
            },
          },
        },
      },
      '400': ArgumentErrorResponse,
      '401': UnauthorizedResponse,
      '402': PaymentRequiredResponse,
      '403': ForbiddenResponse,
      '429': TooManyRequestsResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        total: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
