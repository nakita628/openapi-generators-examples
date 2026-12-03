import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const ControlIdSchema = Type.String({
  ref: 'ControlId',
  pattern: '^hrc-[a-z0-9]{12}$',
  minLength: 1,
  maxLength: 50,
})

export type ControlId = Static<typeof ControlIdSchema>

export const HomeRegionSchema = Type.String({
  ref: 'HomeRegion',
  pattern: '^([a-z]+)-([a-z]+)-([0-9]+)$',
  minLength: 1,
  maxLength: 50,
})

export type HomeRegion = Static<typeof HomeRegionSchema>

export const TargetTypeSchema = Type.Literal('ACCOUNT', { ref: 'TargetType' })

export type TargetType = Static<typeof TargetTypeSchema>

export const TargetIdSchema = Type.String({
  ref: 'TargetId',
  pattern: '^\\d{12}$',
  minLength: 12,
  maxLength: 12,
})

export type TargetId = Static<typeof TargetIdSchema>

export const TargetSchema = Type.Object(
  {
    Type: Type.Intersect([
      TargetTypeSchema,
      Type.Any({ description: 'The target type is always an <code>ACCOUNT</code>.' }),
    ]),
    Id: Type.Optional(
      Type.Intersect([
        TargetIdSchema,
        Type.Any({
          description:
            'The <code>TargetID</code> is a 12-character identifier of the <code>ACCOUNT</code> for which the control was created. (This must be the current account.) ',
        }),
      ]),
    ),
  },
  {
    ref: 'Target',
    description:
      'The target parameter specifies the identifier to which the home region is applied, which is always an <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
  },
)

export type Target = Static<typeof TargetSchema>

export const RequestedTimeSchema = Type.String({ ref: 'RequestedTime', format: 'date-time' })

export type RequestedTime = Static<typeof RequestedTimeSchema>

export const HomeRegionControlSchema = Type.Object(
  {
    ControlId: Type.Optional(
      Type.Intersect([
        ControlIdSchema,
        Type.Any({
          description:
            'A unique identifier that\'s generated for each home region control. It\'s always a string that begins with "hrc-" followed by 12 lowercase letters and numbers.',
        }),
      ]),
    ),
    HomeRegion: Type.Optional(
      Type.Intersect([
        HomeRegionSchema,
        Type.Any({
          description:
            'The AWS Region that\'s been set as home region. For example, "us-west-2" or "eu-central-1" are valid home regions.',
        }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        TargetSchema,
        Type.Any({
          description:
            'The target parameter specifies the identifier to which the home region is applied, which is always an <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
        }),
      ]),
    ),
    RequestedTime: Type.Optional(
      Type.Intersect([
        RequestedTimeSchema,
        Type.Any({
          description:
            'A timestamp representing the time when the customer called <code>CreateHomeregionControl</code> and set the home region for the account.',
        }),
      ]),
    ),
  },
  {
    ref: 'HomeRegionControl',
    description:
      'A home region control is an object that specifies the home region for an account, with some additional information. It contains a target (always of type <code>ACCOUNT</code>), an ID, and a time at which the home region was set.',
  },
)

export type HomeRegionControl = Static<typeof HomeRegionControlSchema>

export const CreateHomeRegionControlResultSchema = Type.Object(
  {
    HomeRegionControl: Type.Optional(
      Type.Intersect([
        HomeRegionControlSchema,
        Type.Any({
          description:
            "This object is the <code>HomeRegionControl</code> object that's returned by a successful call to <code>CreateHomeRegionControl</code>.",
        }),
      ]),
    ),
  },
  { ref: 'CreateHomeRegionControlResult' },
)

export type CreateHomeRegionControlResult = Static<typeof CreateHomeRegionControlResultSchema>

export const DryRunSchema = Type.Boolean({ ref: 'DryRun' })

export type DryRun = Static<typeof DryRunSchema>

export const CreateHomeRegionControlRequestSchema = Type.Object(
  {
    HomeRegion: Type.Intersect([
      HomeRegionSchema,
      Type.Any({ description: 'The name of the home region of the calling account.' }),
    ]),
    Target: Type.Intersect([
      TargetSchema,
      Type.Any({
        description:
          'The account for which this command sets up a home region control. The <code>Target</code> is always of type <code>ACCOUNT</code>.',
      }),
    ]),
    DryRun: Type.Optional(
      Type.Intersect([
        DryRunSchema,
        Type.Any({
          description:
            'Optional Boolean flag to indicate whether any effect should take place. It tests whether the caller has permission to make the call.',
        }),
      ]),
    ),
  },
  { ref: 'CreateHomeRegionControlRequest' },
)

export type CreateHomeRegionControlRequest = Static<typeof CreateHomeRegionControlRequestSchema>

export const InternalServerErrorSchema = Type.Any({ ref: 'InternalServerError' })

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const DryRunOperationSchema = Type.Any({ ref: 'DryRunOperation' })

export type DryRunOperation = Static<typeof DryRunOperationSchema>

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const HomeRegionControlsSchema = Type.Array(HomeRegionControlSchema, {
  ref: 'HomeRegionControls',
  maxItems: 100,
})

export type HomeRegionControls = Static<typeof HomeRegionControlsSchema>

export const TokenSchema = Type.String({
  ref: 'Token',
  pattern: '^[a-zA-Z0-9\\/\\+\\=]{0,2048}$',
  minLength: 0,
  maxLength: 2048,
})

export type Token = Static<typeof TokenSchema>

export const DescribeHomeRegionControlsResultSchema = Type.Object(
  {
    HomeRegionControls: Type.Optional(
      Type.Intersect([
        HomeRegionControlsSchema,
        Type.Any({
          description: 'An array that contains your <code>HomeRegionControl</code> objects.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If a <code>NextToken</code> was returned by a previous call, more results are available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeHomeRegionControlsResult' },
)

export type DescribeHomeRegionControlsResult = Static<typeof DescribeHomeRegionControlsResultSchema>

export const DescribeHomeRegionControlsMaxResultsSchema = Type.Integer({
  ref: 'DescribeHomeRegionControlsMaxResults',
  minimum: 1,
  maximum: 100,
})

export type DescribeHomeRegionControlsMaxResults = Static<
  typeof DescribeHomeRegionControlsMaxResultsSchema
>

export const DescribeHomeRegionControlsRequestSchema = Type.Object(
  {
    ControlId: Type.Optional(
      Type.Intersect([
        ControlIdSchema,
        Type.Any({
          description:
            'The <code>ControlID</code> is a unique identifier string of your <code>HomeRegionControl</code> object.',
        }),
      ]),
    ),
    HomeRegion: Type.Optional(
      Type.Intersect([
        HomeRegionSchema,
        Type.Any({ description: "The name of the home region you'd like to view." }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        TargetSchema,
        Type.Any({
          description:
            'The target parameter specifies the identifier to which the home region is applied, which is always of type <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        DescribeHomeRegionControlsMaxResultsSchema,
        Type.Any({ description: 'The maximum number of filtering results to display per page. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If a <code>NextToken</code> was returned by a previous call, more results are available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeHomeRegionControlsRequest' },
)

export type DescribeHomeRegionControlsRequest = Static<
  typeof DescribeHomeRegionControlsRequestSchema
>

export const GetHomeRegionResultSchema = Type.Object(
  {
    HomeRegion: Type.Optional(
      Type.Intersect([
        HomeRegionSchema,
        Type.Any({ description: 'The name of the home region of the calling account.' }),
      ]),
    ),
  },
  { ref: 'GetHomeRegionResult' },
)

export type GetHomeRegionResult = Static<typeof GetHomeRegionResultSchema>

export const GetHomeRegionRequestSchema = Type.Object({}, { ref: 'GetHomeRegionRequest' })

export type GetHomeRegionRequest = Static<typeof GetHomeRegionRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
