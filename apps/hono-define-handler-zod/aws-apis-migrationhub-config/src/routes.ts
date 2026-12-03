import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ControlIdSchema = z
  .string()
  .regex(/^hrc-[a-z0-9]{12}$/)
  .min(1)
  .max(50)

export type ControlId = z.infer<typeof ControlIdSchema>

export const HomeRegionSchema = z
  .string()
  .regex(/^([a-z]+)-([a-z]+)-([0-9]+)$/)
  .min(1)
  .max(50)

export type HomeRegion = z.infer<typeof HomeRegionSchema>

export const TargetTypeSchema = z.literal('ACCOUNT')

export type TargetType = z.infer<typeof TargetTypeSchema>

export const TargetIdSchema = z
  .string()
  .regex(/^\d{12}$/)
  .length(12)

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

export type Target = z.infer<typeof TargetSchema>

export const RequestedTimeSchema = z.iso.datetime({ offset: true })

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

export type HomeRegionControl = z.infer<typeof HomeRegionControlSchema>

export const CreateHomeRegionControlResultSchema = z.object({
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

export type CreateHomeRegionControlResult = z.infer<typeof CreateHomeRegionControlResultSchema>

export const DryRunSchema = z.boolean()

export type DryRun = z.infer<typeof DryRunSchema>

export const CreateHomeRegionControlRequestSchema = z.object({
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

export type CreateHomeRegionControlRequest = z.infer<typeof CreateHomeRegionControlRequestSchema>

export const InternalServerErrorSchema = z.any()

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const DryRunOperationSchema = z.any()

export type DryRunOperation = z.infer<typeof DryRunOperationSchema>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const HomeRegionControlsSchema = z.array(HomeRegionControlSchema).max(100)

export type HomeRegionControls = z.infer<typeof HomeRegionControlsSchema>

export const TokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
  .min(0)
  .max(2048)

export type Token = z.infer<typeof TokenSchema>

export const DescribeHomeRegionControlsResultSchema = z.object({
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

export type DescribeHomeRegionControlsResult = z.infer<
  typeof DescribeHomeRegionControlsResultSchema
>

export const DescribeHomeRegionControlsMaxResultsSchema = z.int().min(1).max(100)

export type DescribeHomeRegionControlsMaxResults = z.infer<
  typeof DescribeHomeRegionControlsMaxResultsSchema
>

export const DescribeHomeRegionControlsRequestSchema = z.object({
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

export type DescribeHomeRegionControlsRequest = z.infer<
  typeof DescribeHomeRegionControlsRequestSchema
>

export const GetHomeRegionResultSchema = z.object({
  HomeRegion: z
    .intersection(
      HomeRegionSchema,
      z.any().meta({ description: 'The name of the home region of the calling account.' }),
    )
    .exactOptional(),
})

export type GetHomeRegionResult = z.infer<typeof GetHomeRegionResultSchema>

export const GetHomeRegionRequestSchema = z.object({})

export type GetHomeRegionRequest = z.infer<typeof GetHomeRegionRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSMigrationHubMultiAccountServiceCreateHomeRegionControlHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSMigrationHubMultiAccountService.CreateHomeRegionControl'),
    }),
    json: CreateHomeRegionControlRequestSchema,
    response: CreateHomeRegionControlResultSchema,
  })

export const postXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSMigrationHubMultiAccountService.DescribeHomeRegionControls'),
    }),
    json: DescribeHomeRegionControlsRequestSchema,
    response: DescribeHomeRegionControlsResultSchema,
  })

export const postXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHubMultiAccountService.GetHomeRegion'),
  }),
  json: GetHomeRegionRequestSchema,
  response: GetHomeRegionResultSchema,
})
