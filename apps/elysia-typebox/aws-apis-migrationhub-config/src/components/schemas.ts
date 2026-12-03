import { t } from 'elysia'

export const ControlIdSchema = t.String({
  pattern: '^hrc-[a-z0-9]{12}$',
  minLength: 1,
  maxLength: 50,
})

export const HomeRegionSchema = t.String({
  pattern: '^([a-z]+)-([a-z]+)-([0-9]+)$',
  minLength: 1,
  maxLength: 50,
})

export const TargetTypeSchema = t.Literal('ACCOUNT')

export const TargetIdSchema = t.String({ pattern: '^\\d{12}$', minLength: 12, maxLength: 12 })

export const TargetSchema = t.Object(
  {
    Type: t.Intersect([TargetTypeSchema, t.Unknown()]),
    Id: t.Optional(t.Intersect([TargetIdSchema, t.Unknown()])),
  },
  {
    description:
      'The target parameter specifies the identifier to which the home region is applied, which is always an <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
  },
)

export const RequestedTimeSchema = t.Date()

export const HomeRegionControlSchema = t.Object(
  {
    ControlId: t.Optional(t.Intersect([ControlIdSchema, t.Unknown()])),
    HomeRegion: t.Optional(t.Intersect([HomeRegionSchema, t.Unknown()])),
    Target: t.Optional(t.Intersect([TargetSchema, t.Unknown()])),
    RequestedTime: t.Optional(t.Intersect([RequestedTimeSchema, t.Unknown()])),
  },
  {
    description:
      'A home region control is an object that specifies the home region for an account, with some additional information. It contains a target (always of type <code>ACCOUNT</code>), an ID, and a time at which the home region was set.',
  },
)

export const CreateHomeRegionControlResultSchema = t.Object({
  HomeRegionControl: t.Optional(t.Intersect([HomeRegionControlSchema, t.Unknown()])),
})

export const DryRunSchema = t.Boolean()

export const CreateHomeRegionControlRequestSchema = t.Object(
  {
    HomeRegion: t.Intersect([HomeRegionSchema, t.Unknown()]),
    Target: t.Intersect([TargetSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([DryRunSchema, t.Unknown()])),
  },
  { title: 'CreateHomeRegionControlRequest' },
)

export const InternalServerErrorSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const DryRunOperationSchema = t.Unknown()

export const InvalidInputExceptionSchema = t.Unknown()

export const HomeRegionControlsSchema = t.Array(HomeRegionControlSchema, { maxItems: 100 })

export const TokenSchema = t.String({
  pattern: '^[a-zA-Z0-9\\/\\+\\=]{0,2048}$',
  minLength: 0,
  maxLength: 2048,
})

export const DescribeHomeRegionControlsResultSchema = t.Object({
  HomeRegionControls: t.Optional(t.Intersect([HomeRegionControlsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const DescribeHomeRegionControlsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeHomeRegionControlsRequestSchema = t.Object(
  {
    ControlId: t.Optional(t.Intersect([ControlIdSchema, t.Unknown()])),
    HomeRegion: t.Optional(t.Intersect([HomeRegionSchema, t.Unknown()])),
    Target: t.Optional(t.Intersect([TargetSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeHomeRegionControlsMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'DescribeHomeRegionControlsRequest' },
)

export const GetHomeRegionResultSchema = t.Object({
  HomeRegion: t.Optional(t.Intersect([HomeRegionSchema, t.Unknown()])),
})

export const GetHomeRegionRequestSchema = t.Object({}, { title: 'GetHomeRegionRequest' })
