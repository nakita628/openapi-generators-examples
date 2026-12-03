import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ControlIdSchema = z
  .string()
  .regex(/^hrc-[a-z0-9]{12}$/)
  .min(1)
  .max(50)
  .meta({ ref: 'ControlId' })

export type ControlId = z.infer<typeof ControlIdSchema>

export const HomeRegionSchema = z
  .string()
  .regex(/^([a-z]+)-([a-z]+)-([0-9]+)$/)
  .min(1)
  .max(50)
  .meta({ ref: 'HomeRegion' })

export type HomeRegion = z.infer<typeof HomeRegionSchema>

export const TargetTypeSchema = z.literal('ACCOUNT').meta({ ref: 'TargetType' })

export type TargetType = z.infer<typeof TargetTypeSchema>

export const TargetIdSchema = z
  .string()
  .regex(/^\d{12}$/)
  .length(12)
  .meta({ ref: 'TargetId' })

export type TargetId = z.infer<typeof TargetIdSchema>

export const TargetSchema = z
  .object({
    Type: z.intersection(
      TargetTypeSchema,
      z.any().meta({ description: 'The target type is always an <code>ACCOUNT</code>.' }),
    ),
    Id: z
      .intersection(
        TargetIdSchema,
        z
          .any()
          .meta({
            description:
              'The <code>TargetID</code> is a 12-character identifier of the <code>ACCOUNT</code> for which the control was created. (This must be the current account.) ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The target parameter specifies the identifier to which the home region is applied, which is always an <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
  })
  .meta({ ref: 'Target' })

export type Target = z.infer<typeof TargetSchema>

export const RequestedTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'RequestedTime' })

export type RequestedTime = z.infer<typeof RequestedTimeSchema>

export const HomeRegionControlSchema = z
  .object({
    ControlId: z
      .intersection(
        ControlIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier that\'s generated for each home region control. It\'s always a string that begins with "hrc-" followed by 12 lowercase letters and numbers.',
          }),
      )
      .exactOptional(),
    HomeRegion: z
      .intersection(
        HomeRegionSchema,
        z
          .any()
          .meta({
            description:
              'The AWS Region that\'s been set as home region. For example, "us-west-2" or "eu-central-1" are valid home regions.',
          }),
      )
      .exactOptional(),
    Target: z
      .intersection(
        TargetSchema,
        z
          .any()
          .meta({
            description:
              'The target parameter specifies the identifier to which the home region is applied, which is always an <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
          }),
      )
      .exactOptional(),
    RequestedTime: z
      .intersection(
        RequestedTimeSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp representing the time when the customer called <code>CreateHomeregionControl</code> and set the home region for the account.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A home region control is an object that specifies the home region for an account, with some additional information. It contains a target (always of type <code>ACCOUNT</code>), an ID, and a time at which the home region was set.',
  })
  .meta({ ref: 'HomeRegionControl' })

export type HomeRegionControl = z.infer<typeof HomeRegionControlSchema>

export const CreateHomeRegionControlResultSchema = z
  .object({
    HomeRegionControl: z
      .intersection(
        HomeRegionControlSchema,
        z
          .any()
          .meta({
            description:
              "This object is the <code>HomeRegionControl</code> object that's returned by a successful call to <code>CreateHomeRegionControl</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateHomeRegionControlResult' })

export type CreateHomeRegionControlResult = z.infer<typeof CreateHomeRegionControlResultSchema>

export const DryRunSchema = z.boolean().meta({ ref: 'DryRun' })

export type DryRun = z.infer<typeof DryRunSchema>

export const CreateHomeRegionControlRequestSchema = z
  .object({
    HomeRegion: z.intersection(
      HomeRegionSchema,
      z.any().meta({ description: 'The name of the home region of the calling account.' }),
    ),
    Target: z.intersection(
      TargetSchema,
      z
        .any()
        .meta({
          description:
            'The account for which this command sets up a home region control. The <code>Target</code> is always of type <code>ACCOUNT</code>.',
        }),
    ),
    DryRun: z
      .intersection(
        DryRunSchema,
        z
          .any()
          .meta({
            description:
              'Optional Boolean flag to indicate whether any effect should take place. It tests whether the caller has permission to make the call.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateHomeRegionControlRequest' })

export type CreateHomeRegionControlRequest = z.infer<typeof CreateHomeRegionControlRequestSchema>

export const InternalServerErrorSchema = z.any().meta({ ref: 'InternalServerError' })

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const ServiceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const DryRunOperationSchema = z.any().meta({ ref: 'DryRunOperation' })

export type DryRunOperation = z.infer<typeof DryRunOperationSchema>

export const InvalidInputExceptionSchema = z.any().meta({ ref: 'InvalidInputException' })

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const HomeRegionControlsSchema = z
  .array(HomeRegionControlSchema)
  .max(100)
  .meta({ ref: 'HomeRegionControls' })

export type HomeRegionControls = z.infer<typeof HomeRegionControlsSchema>

export const TokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
  .min(0)
  .max(2048)
  .meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>

export const DescribeHomeRegionControlsResultSchema = z
  .object({
    HomeRegionControls: z
      .intersection(
        HomeRegionControlsSchema,
        z
          .any()
          .meta({
            description: 'An array that contains your <code>HomeRegionControl</code> objects.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'If a <code>NextToken</code> was returned by a previous call, more results are available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeHomeRegionControlsResult' })

export type DescribeHomeRegionControlsResult = z.infer<
  typeof DescribeHomeRegionControlsResultSchema
>

export const DescribeHomeRegionControlsMaxResultsSchema = z
  .int()
  .min(1)
  .max(100)
  .meta({ ref: 'DescribeHomeRegionControlsMaxResults' })

export type DescribeHomeRegionControlsMaxResults = z.infer<
  typeof DescribeHomeRegionControlsMaxResultsSchema
>

export const DescribeHomeRegionControlsRequestSchema = z
  .object({
    ControlId: z
      .intersection(
        ControlIdSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ControlID</code> is a unique identifier string of your <code>HomeRegionControl</code> object.',
          }),
      )
      .exactOptional(),
    HomeRegion: z
      .intersection(
        HomeRegionSchema,
        z.any().meta({ description: "The name of the home region you'd like to view." }),
      )
      .exactOptional(),
    Target: z
      .intersection(
        TargetSchema,
        z
          .any()
          .meta({
            description:
              'The target parameter specifies the identifier to which the home region is applied, which is always of type <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        DescribeHomeRegionControlsMaxResultsSchema,
        z
          .any()
          .meta({ description: 'The maximum number of filtering results to display per page. ' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'If a <code>NextToken</code> was returned by a previous call, more results are available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeHomeRegionControlsRequest' })

export type DescribeHomeRegionControlsRequest = z.infer<
  typeof DescribeHomeRegionControlsRequestSchema
>

export const GetHomeRegionResultSchema = z
  .object({
    HomeRegion: z
      .intersection(
        HomeRegionSchema,
        z.any().meta({ description: 'The name of the home region of the calling account.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetHomeRegionResult' })

export type GetHomeRegionResult = z.infer<typeof GetHomeRegionResultSchema>

export const GetHomeRegionRequestSchema = z.object({}).meta({ ref: 'GetHomeRegionRequest' })

export type GetHomeRegionRequest = z.infer<typeof GetHomeRegionRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
