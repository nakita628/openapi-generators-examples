import { Type, type Static } from 'typebox'

export const ErrorModelSchema = Type.Object(
  {
    fault: Type.Optional(
      Type.Object({
        detail: Type.Optional(Type.Object({ errorcode: Type.Optional(Type.String()) })),
        faultString: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'ErrorModel' },
)

export type ErrorModel = Static<typeof ErrorModelSchema>

export const DateRangeSchema = Type.Object(
  {
    end: Type.Optional(Type.String({ format: 'date-time' })),
    start: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'dateRange', additionalProperties: false },
)

export type DateRange = Static<typeof DateRangeSchema>

export const AccurateProgrammeTimeSchema = DateRangeSchema

export type AccurateProgrammeTime = Static<typeof AccurateProgrammeTimeSchema>

export const BroadcastTimeSchema = Type.Intersect(
  [
    DateRangeSchema,
    Type.Object({
      duration: Type.Optional(
        Type.String({
          pattern:
            '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
        }),
      ),
    }),
  ],
  { ref: 'broadcastTime' },
)

export type BroadcastTime = Static<typeof BroadcastTimeSchema>

export const AccurateTimeSchema = BroadcastTimeSchema

export type AccurateTime = Static<typeof AccurateTimeSchema>

export const ActualStartSchema = Type.String({ ref: 'actual_start', format: 'date-time' })

export type ActualStart = Static<typeof ActualStartSchema>

export const AdvertisingAllowedSchema = Type.String({
  ref: 'advertising_allowed',
  pattern: '[a-z0-9_]+',
})

export type AdvertisingAllowed = Static<typeof AdvertisingAllowedSchema>

export const AffectedBySchema = Type.Object(
  {
    filter: Type.Optional(
      Type.Array(
        Type.Object(
          {
            description: Type.String(),
            filter: Type.Optional(
              Type.Array(
                Type.Object(
                  { description: Type.String(), name: Type.String() },
                  { additionalProperties: false },
                ),
              ),
            ),
            name: Type.String(),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'affected_by', additionalProperties: false },
)

export type AffectedBy = Static<typeof AffectedBySchema>

export const AlternateImagesMixinSchema = Type.Object(
  {
    alternate_images: Type.Object(
      {
        alternate_image: Type.Optional(
          Type.Array(
            Type.Object(
              {
                alternate_images: Type.Object(
                  {
                    alternate_image: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            href: Type.Optional(Type.String()),
                            template_url: Type.String(),
                            type: Type.Optional(Type.String()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
                href: Type.Optional(Type.String()),
                template_url: Type.String(),
                type: Type.Optional(Type.String()),
              },
              { additionalProperties: false },
            ),
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'alternate_images_mixin', additionalProperties: false },
)

export type AlternateImagesMixin = Static<typeof AlternateImagesMixinSchema>

export const PidSchema = Type.String({ ref: 'pid', pattern: '([a-z0-9\\.\\-]+|.*PID.*)' })

export type Pid = Static<typeof PidSchema>

export const TitleSchema = Type.String({ ref: 'title' })

export type Title = Static<typeof TitleSchema>

export const ContainersTitleSchema = Type.String({ ref: 'containers_title' })

export type ContainersTitle = Static<typeof ContainersTitleSchema>

export const PresentationTitleSchema = Type.String({ ref: 'presentation_title' })

export type PresentationTitle = Static<typeof PresentationTitleSchema>

export const AncestorTitlesSchema = Type.Object(
  {
    brand: Type.Optional(
      Type.Object(
        { pid: PidSchema, title: Type.Optional(TitleSchema) },
        { additionalProperties: false },
      ),
    ),
    episode: Type.Optional(
      Type.Object(
        {
          brand: Type.Optional(
            Type.Object(
              { pid: PidSchema, title: Type.Optional(TitleSchema) },
              { additionalProperties: false },
            ),
          ),
          containers_title: Type.Optional(ContainersTitleSchema),
          episode: Type.Optional(
            Type.Object(
              {
                containers_title: Type.Optional(ContainersTitleSchema),
                pid: PidSchema,
                presentation_title: Type.Optional(PresentationTitleSchema),
                title: Type.Optional(TitleSchema),
              },
              { additionalProperties: false },
            ),
          ),
          pid: PidSchema,
          presentation_title: Type.Optional(PresentationTitleSchema),
          series: Type.Optional(
            Type.Array(
              Type.Object(
                { pid: PidSchema, title: Type.Optional(TitleSchema) },
                { additionalProperties: false },
              ),
              { maxItems: 5 },
            ),
          ),
          title: Type.Optional(TitleSchema),
        },
        { additionalProperties: false },
      ),
    ),
    series: Type.Optional(
      Type.Array(
        Type.Object(
          { pid: PidSchema, title: Type.Optional(TitleSchema) },
          { additionalProperties: false },
        ),
        { maxItems: 5 },
      ),
    ),
  },
  { ref: 'ancestor_titles', additionalProperties: false },
)

export type AncestorTitles = Static<typeof AncestorTitlesSchema>

export const ReferenceAttributesSchema = Type.Object(
  { href: Type.String(), result_type: Type.String() },
  { ref: 'referenceAttributes', additionalProperties: false },
)

export type ReferenceAttributes = Static<typeof ReferenceAttributesSchema>

export const ReferenceSchema = Type.Intersect(
  [
    ReferenceAttributesSchema,
    Type.Object({
      href_deprecated: Type.Optional(Type.Boolean()),
      result_type_deprecated: Type.Optional(Type.Boolean()),
    }),
  ],
  { ref: 'reference' },
)

export type Reference = Static<typeof ReferenceSchema>

export const AncestorsSchema = ReferenceSchema

export type Ancestors = Static<typeof AncestorsSchema>

export const AncestorsTitlesSchema = Type.Object(
  {
    brand: Type.Optional(
      Type.Object(
        { pid: PidSchema, title: Type.Optional(TitleSchema) },
        { additionalProperties: false },
      ),
    ),
    episode: Type.Optional(
      Type.Object(
        {
          brand: Type.Optional(
            Type.Object(
              { pid: PidSchema, title: Type.Optional(TitleSchema) },
              { additionalProperties: false },
            ),
          ),
          containers_title: Type.Optional(ContainersTitleSchema),
          episode: Type.Optional(
            Type.Object(
              {
                containers_title: Type.Optional(ContainersTitleSchema),
                pid: PidSchema,
                presentation_title: Type.Optional(PresentationTitleSchema),
                title: Type.Optional(TitleSchema),
              },
              { additionalProperties: false },
            ),
          ),
          pid: PidSchema,
          presentation_title: Type.Optional(PresentationTitleSchema),
          series: Type.Optional(
            Type.Array(
              Type.Object(
                { pid: PidSchema, title: Type.Optional(TitleSchema) },
                { additionalProperties: false },
              ),
              { maxItems: 5 },
            ),
          ),
          title: Type.Optional(TitleSchema),
        },
        { additionalProperties: false },
      ),
    ),
    series: Type.Optional(
      Type.Array(
        Type.Object(
          { pid: PidSchema, title: Type.Optional(TitleSchema) },
          { additionalProperties: false },
        ),
        { maxItems: 5 },
      ),
    ),
  },
  { ref: 'ancestors_titles', additionalProperties: false },
)

export type AncestorsTitles = Static<typeof AncestorsTitlesSchema>

export const PidReferenceSchema = Type.Object(
  {
    href: Type.Optional(Type.String()),
    pid: PidSchema,
    position: Type.Optional(Type.Integer()),
    result_type: Type.String(),
  },
  { ref: 'pidReference', additionalProperties: false },
)

export type PidReference = Static<typeof PidReferenceSchema>

export const MediaProfileGroupSchema = Type.Object(
  {
    '#text': Type.Optional(Type.String()),
    context: Type.Optional(Type.String()),
    pid: Type.Optional(PidSchema),
    platform: Type.Optional(Type.String()),
    territory: Type.Optional(Type.String()),
    transport: Type.Optional(Type.String()),
  },
  { ref: 'media_profile_group', additionalProperties: false },
)

export type MediaProfileGroup = Static<typeof MediaProfileGroupSchema>

export const MediaProfileGroupsSchema = Type.Object(
  { media_profile_group: Type.Optional(Type.Array(MediaProfileGroupSchema)) },
  { ref: 'media_profile_groups', additionalProperties: false },
)

export type MediaProfileGroups = Static<typeof MediaProfileGroupsSchema>

export const ServiceReferenceSchema = Type.Object(
  { href: Type.String(), result_type: Type.String(), sid: Type.String() },
  { ref: 'serviceReference', additionalProperties: false },
)

export type ServiceReference = Static<typeof ServiceReferenceSchema>

export const AvailabilityDebugSchema = Type.Object(
  {
    availability_of: PidReferenceSchema,
    media_profile_groups: Type.Optional(MediaProfileGroupsSchema),
    service: Type.Optional(ServiceReferenceSchema),
    territory: Type.Optional(Type.String()),
  },
  { ref: 'availability-debug', additionalProperties: false },
)

export type AvailabilityDebug = Static<typeof AvailabilityDebugSchema>

export const AvailabilityOfSchema = Type.Object(
  {
    href: Type.String(),
    pid: PidSchema,
    result_type: Type.String(),
    type: Type.Optional(Type.String()),
  },
  { ref: 'availability_of', additionalProperties: false },
)

export type AvailabilityOf = Static<typeof AvailabilityOfSchema>

export const AvailabilityTypeSchema = Type.Union(
  [Type.Literal('ondemand'), Type.Literal('simulcast'), Type.Literal('webcast')],
  { ref: 'availability_type' },
)

export type AvailabilityType = Static<typeof AvailabilityTypeSchema>

export const MediaSetSchema = Type.String({ ref: 'media_set' })

export type MediaSet = Static<typeof MediaSetSchema>

export const RevocationStatusSchema = Type.String({ ref: 'revocation_status' })

export type RevocationStatus = Static<typeof RevocationStatusSchema>

export const ScheduledTimeSchema = Type.Object(
  {
    end: Type.Optional(Type.String({ format: 'date-time' })),
    start: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'scheduled_time', additionalProperties: false },
)

export type ScheduledTime = Static<typeof ScheduledTimeSchema>

export const StatusSchema = Type.String({ ref: 'status' })

export type Status = Static<typeof StatusSchema>

export const AvailabilitySchema = Type.Object(
  {
    accurate_programme_time: Type.Optional(DateRangeSchema),
    actual_start: Type.Optional(ActualStartSchema),
    'availability-debug': Type.Optional(AvailabilityDebugSchema),
    availability_of: Type.Optional(Type.Array(AvailabilityOfSchema)),
    availability_type: AvailabilityTypeSchema,
    media_availability_time: Type.Optional(DateRangeSchema),
    media_set: Type.Optional(Type.Array(MediaSetSchema)),
    revocation_status: Type.Optional(RevocationStatusSchema),
    scheduled_time: Type.Optional(ScheduledTimeSchema),
    status: StatusSchema,
  },
  { ref: 'availability', additionalProperties: false },
)

export type Availability = Static<typeof AvailabilitySchema>

export const AvailabilityMixinSchema = Type.Object(
  {
    availability: Type.Optional(
      Type.Array(
        Type.Object(
          {
            status: StatusSchema,
            version_types: Type.Object(
              {
                version_type: Type.Array(
                  Type.Object(
                    {
                      end: Type.Optional(Type.String({ format: 'date-time' })),
                      id: Type.Optional(Type.String()),
                      start: Type.Optional(Type.String({ format: 'date-time' })),
                      version_type: Type.Array(
                        Type.Object(
                          {
                            availability: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    status: StatusSchema,
                                    version_types: Type.Object(
                                      {
                                        version_type: Type.Array(
                                          Type.Object(
                                            {
                                              end: Type.Optional(
                                                Type.String({ format: 'date-time' }),
                                              ),
                                              id: Type.Optional(Type.String()),
                                              start: Type.Optional(
                                                Type.String({ format: 'date-time' }),
                                              ),
                                              version_type: Type.Array(
                                                Type.Object(
                                                  {
                                                    end: Type.Optional(
                                                      Type.String({ format: 'date-time' }),
                                                    ),
                                                    id: Type.Optional(Type.String()),
                                                    start: Type.Optional(
                                                      Type.String({ format: 'date-time' }),
                                                    ),
                                                  },
                                                  { additionalProperties: false },
                                                ),
                                                { minItems: 1 },
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          { minItems: 1 },
                                        ),
                                      },
                                      { additionalProperties: false },
                                    ),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                            ),
                            end: Type.Optional(Type.String({ format: 'date-time' })),
                            id: Type.Optional(Type.String()),
                            start: Type.Optional(Type.String({ format: 'date-time' })),
                          },
                          { additionalProperties: false },
                        ),
                        { minItems: 1 },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  { minItems: 1 },
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'availability_mixin', additionalProperties: false },
)

export type AvailabilityMixin = Static<typeof AvailabilityMixinSchema>

export const AvailableMediaSetsSchema = Type.Object(
  {
    media_sets: Type.Optional(
      Type.Object(
        {
          media_set: Type.Array(
            Type.Object(
              {
                '#text': Type.Optional(Type.String()),
                media_sets: Type.Optional(
                  Type.Object(
                    {
                      media_set: Type.Array(
                        Type.Object(
                          { '#text': Type.Optional(Type.String()) },
                          { additionalProperties: false },
                        ),
                        { minItems: 1 },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
            { minItems: 1 },
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'available_media_sets', additionalProperties: false },
)

export type AvailableMediaSets = Static<typeof AvailableMediaSetsSchema>

export const AvailableVersionsMediaSetsSchema = Type.Object(
  {
    media_sets: Type.Optional(
      Type.Object(
        {
          media_set: Type.Array(
            Type.Object(
              {
                actual_start: Type.Optional(Type.String({ format: 'date-time' })),
                name: Type.String(),
                territories: Type.Optional(
                  Type.Object(
                    {
                      media_sets: Type.Optional(
                        Type.Object(
                          {
                            media_set: Type.Array(
                              Type.Object(
                                {
                                  actual_start: Type.Optional(Type.String({ format: 'date-time' })),
                                  name: Type.String(),
                                  territories: Type.Optional(
                                    Type.Object(
                                      { territory: Type.Optional(Type.Array(Type.String())) },
                                      { additionalProperties: false },
                                    ),
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                              { minItems: 1 },
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      territory: Type.Optional(Type.Array(Type.String())),
                    },
                    { additionalProperties: false },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
            { minItems: 1 },
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'available_versions_media_sets', additionalProperties: false },
)

export type AvailableVersionsMediaSets = Static<typeof AvailableVersionsMediaSetsSchema>

export const AvailableMixinsSchema = Type.Object(
  {
    availabilities: Type.Object(
      {
        availabilities: Type.Object(
          {
            availability: Type.Array(
              Type.Object(
                {
                  accurate_end: Type.Optional(Type.String({ format: 'date-time' })),
                  accurate_start: Type.Optional(Type.String({ format: 'date-time' })),
                  available_versions_media_sets: AvailableVersionsMediaSetsSchema,
                  media_availability_end: Type.Optional(Type.String({ format: 'date-time' })),
                  media_availability_start: Type.Optional(Type.String({ format: 'date-time' })),
                  payment_type: Type.Optional(Type.String()),
                  scheduled_end: Type.Optional(Type.String({ format: 'date-time' })),
                  scheduled_start: Type.Optional(Type.String({ format: 'date-time' })),
                  status: Type.Optional(Type.String()),
                  type: Type.Optional(Type.String()),
                },
                { additionalProperties: false },
              ),
              { minItems: 1 },
            ),
            type: Type.Optional(Type.String()),
          },
          { additionalProperties: false },
        ),
        availability: Type.Array(
          Type.Object(
            {
              accurate_end: Type.Optional(Type.String({ format: 'date-time' })),
              accurate_start: Type.Optional(Type.String({ format: 'date-time' })),
              available_versions_media_sets: AvailableVersionsMediaSetsSchema,
              media_availability_end: Type.Optional(Type.String({ format: 'date-time' })),
              media_availability_start: Type.Optional(Type.String({ format: 'date-time' })),
              payment_type: Type.Optional(Type.String()),
              scheduled_end: Type.Optional(Type.String({ format: 'date-time' })),
              scheduled_start: Type.Optional(Type.String({ format: 'date-time' })),
              status: Type.Optional(Type.String()),
              type: Type.Optional(Type.String()),
            },
            { additionalProperties: false },
          ),
          { minItems: 1 },
        ),
        type: Type.Optional(Type.String()),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'available_mixins', additionalProperties: false },
)

export type AvailableMixins = Static<typeof AvailableMixinsSchema>

export const WarningItemsSchema = Type.Object(
  {
    warning: Type.Optional(
      Type.Array(
        Type.Object(
          {
            '#text': Type.Optional(Type.String()),
            short_description: Type.Optional(Type.String()),
            warning: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    '#text': Type.Optional(Type.String()),
                    short_description: Type.Optional(Type.String()),
                    warning_code: Type.Optional(Type.String()),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
            warning_code: Type.Optional(Type.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'warning_items', additionalProperties: false },
)

export type WarningItems = Static<typeof WarningItemsSchema>

export const WarningTextsSchema = Type.Object(
  {
    warning_text: Type.Optional(
      Type.Array(
        Type.Object(
          {
            '#text': Type.Optional(Type.String()),
            length: Type.Optional(Type.String()),
            warning_text: Type.Optional(
              Type.Array(
                Type.Object(
                  { '#text': Type.Optional(Type.String()), length: Type.Optional(Type.String()) },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'warning_texts', additionalProperties: false },
)

export type WarningTexts = Static<typeof WarningTextsSchema>

export const GuidanceWarningsSchema = Type.Object(
  {
    warnings: Type.Optional(
      Type.Object(
        {
          warning_items: Type.Optional(WarningItemsSchema),
          warning_texts: Type.Optional(WarningTextsSchema),
          warnings: Type.Optional(
            Type.Object(
              {
                warning_items: Type.Optional(WarningItemsSchema),
                warning_texts: Type.Optional(WarningTextsSchema),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'guidance_warnings', additionalProperties: false },
)

export type GuidanceWarnings = Static<typeof GuidanceWarningsSchema>

export const AvailableVersionsElementSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Array(
        Type.Object(
          {
            available_mixins: Type.Optional(AvailableMixinsSchema),
            competition_warning: Type.Optional(Type.Boolean()),
            duration: Type.Optional(
              Type.String({
                pattern:
                  '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
              }),
            ),
            guidance_warnings: Type.Optional(GuidanceWarningsSchema),
            pid: Type.Optional(PidSchema),
            types: Type.Array(
              Type.Object(
                { type: Type.Optional(Type.Array(Type.String())) },
                { additionalProperties: false },
              ),
              { minItems: 1 },
            ),
            version: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    available_mixins: Type.Optional(AvailableMixinsSchema),
                    competition_warning: Type.Optional(Type.Boolean()),
                    duration: Type.Optional(
                      Type.String({
                        pattern:
                          '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
                      }),
                    ),
                    guidance_warnings: Type.Optional(GuidanceWarningsSchema),
                    pid: Type.Optional(PidSchema),
                    types: Type.Array(
                      Type.Object(
                        { type: Type.Optional(Type.Array(Type.String())) },
                        { additionalProperties: false },
                      ),
                      { minItems: 1 },
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'available_versions_element', additionalProperties: false },
)

export type AvailableVersionsElement = Static<typeof AvailableVersionsElementSchema>

export const AvailableSimulcastsSchema = Type.Object(
  { available: Type.Integer(), available_versions_element: AvailableVersionsElementSchema },
  { ref: 'available_simulcasts', additionalProperties: false },
)

export type AvailableSimulcasts = Static<typeof AvailableSimulcastsSchema>

export const AvailableVersionsSchema = Type.Object(
  { available: Type.Integer(), available_versions_element: AvailableVersionsElementSchema },
  { ref: 'available_versions', additionalProperties: false },
)

export type AvailableVersions = Static<typeof AvailableVersionsSchema>

export const AvailableWebcastsSchema = Type.Object(
  { available: Type.Integer(), available_versions_element: AvailableVersionsElementSchema },
  { ref: 'available_webcasts', additionalProperties: false },
)

export type AvailableWebcasts = Static<typeof AvailableWebcastsSchema>

export const ContributionsMixinContributorNameSchema = Type.Object(
  {
    name: Type.Object(
      {
        family: Type.Optional(Type.String()),
        given: Type.Optional(Type.String()),
        name: Type.Object(
          {
            family: Type.Optional(Type.String()),
            given: Type.Optional(Type.String()),
            presentation: Type.Optional(Type.String()),
            title: Type.Optional(Type.String()),
          },
          { additionalProperties: false },
        ),
        presentation: Type.Optional(Type.String()),
        title: Type.Optional(Type.String()),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'contributions_mixin_contributor_name', additionalProperties: false },
)

export type ContributionsMixinContributorName = Static<
  typeof ContributionsMixinContributorNameSchema
>

export const TypeSchema = Type.String({ ref: 'type' })

export type TypeType = Static<typeof TypeSchema>

export const ContributionsMixinContributorSchema = Type.Object(
  {
    contributor: Type.Object(
      {
        contributions_mixin_contributor_name: Type.Optional(
          ContributionsMixinContributorNameSchema,
        ),
        contributor: Type.Object(
          {
            contributions_mixin_contributor_name: Type.Optional(
              ContributionsMixinContributorNameSchema,
            ),
            href: Type.Optional(Type.String()),
            type: Type.Optional(TypeSchema),
          },
          { additionalProperties: false },
        ),
        href: Type.Optional(Type.String()),
        type: Type.Optional(TypeSchema),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'contributions_mixin_contributor', additionalProperties: false },
)

export type ContributionsMixinContributor = Static<typeof ContributionsMixinContributorSchema>

export const ContributionsMixinContributionSchema = Type.Object(
  {
    contribution: Type.Object(
      {
        character_name: Type.Optional(Type.String()),
        contribution: Type.Object(
          {
            character_name: Type.Optional(Type.String()),
            contributions_mixin_contributor: Type.Optional(ContributionsMixinContributorSchema),
            credit_role: Type.Optional(
              Type.Object(
                { '#text': Type.Optional(Type.String()), id: Type.Optional(Type.String()) },
                { additionalProperties: false },
              ),
            ),
          },
          { additionalProperties: false },
        ),
        contributions_mixin_contributor: Type.Optional(ContributionsMixinContributorSchema),
        credit_role: Type.Optional(
          Type.Object(
            { '#text': Type.Optional(Type.String()), id: Type.Optional(Type.String()) },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'contributions_mixin_contribution', additionalProperties: false },
)

export type ContributionsMixinContribution = Static<typeof ContributionsMixinContributionSchema>

export const ContributionsMixinSchema = Type.Object(
  {
    contributions: Type.Object(
      {
        contributions: Type.Object(
          {
            contributions_mixin_contribution: Type.Optional(
              Type.Array(ContributionsMixinContributionSchema),
            ),
            href: Type.Optional(Type.String()),
          },
          { additionalProperties: false },
        ),
        contributions_mixin_contribution: Type.Optional(
          Type.Array(ContributionsMixinContributionSchema),
        ),
        href: Type.Optional(Type.String()),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'contributions_mixin', additionalProperties: false },
)

export type ContributionsMixin = Static<typeof ContributionsMixinSchema>

export const EmbargoedSchema = Type.Union([Type.Literal('true'), Type.Literal('false')], {
  ref: 'embargoed',
})

export type Embargoed = Static<typeof EmbargoedSchema>

export const ExpectedChildCountSchema = Type.Integer({ ref: 'expected_child_count' })

export type ExpectedChildCount = Static<typeof ExpectedChildCountSchema>

export const GenreSchema = Type.Object(
  {
    '#text': Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'genre', additionalProperties: false },
)

export type Genre = Static<typeof GenreSchema>

export const GenreGroupSchema = Type.Object(
  {
    genres: Type.Object(
      { genre: Type.Optional(Type.Array(GenreSchema)) },
      { additionalProperties: false },
    ),
    id: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'genre_group', additionalProperties: false },
)

export type GenreGroup = Static<typeof GenreGroupSchema>

export const GenreGroupingsTypeSchema = Type.Object(
  { genre_group: Type.Optional(Type.Array(GenreGroupSchema)) },
  { ref: 'genreGroupingsType', additionalProperties: false },
)

export type GenreGroupingsType = Static<typeof GenreGroupingsTypeSchema>

export const IdentifierSchema = Type.Object(
  {
    '#text': Type.Optional(Type.String()),
    authority: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'identifier', additionalProperties: false },
)

export type Identifier = Static<typeof IdentifierSchema>

export const IdentifiersSchema = Type.Object(
  { identifier: Type.Array(IdentifierSchema, { minItems: 1 }) },
  { ref: 'identifiers', additionalProperties: false },
)

export type Identifiers = Static<typeof IdentifiersSchema>

export const DeprecationAttributesSchema = Type.Object(
  {
    deprecated: Type.Boolean(),
    deprecated_since: Type.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' }),
    replaced_by: Type.String(),
  },
  { ref: 'deprecationAttributes', additionalProperties: false },
)

export type DeprecationAttributes = Static<typeof DeprecationAttributesSchema>

export const ImageLinkSchema = Type.Object(
  {
    image: Type.Union([
      DeprecationAttributesSchema,
      Type.Object({
        image: Type.Object(
          { pid: Type.Optional(PidSchema), template_url: Type.String() },
          { additionalProperties: false },
        ),
        pid: Type.Optional(PidSchema),
        template_url: Type.String(),
      }),
    ]),
  },
  { ref: 'image_link', additionalProperties: false },
)

export type ImageLink = Static<typeof ImageLinkSchema>

export const ImagesMixinSchema = Type.Object(
  {
    images: Type.Object(
      {
        image: Type.Optional(
          Type.Object(
            {
              href: Type.Optional(Type.String()),
              images: Type.Object(
                {
                  image: Type.Optional(
                    Type.Object(
                      {
                        href: Type.Optional(Type.String()),
                        inherited_from: Type.Optional(
                          Type.Object(
                            {
                              href: Type.Optional(Type.String()),
                              result_type: Type.Optional(Type.String()),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        template_url: Type.String(),
                        type: Type.Optional(Type.String()),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
              inherited_from: Type.Optional(
                Type.Object(
                  { href: Type.Optional(Type.String()), result_type: Type.Optional(Type.String()) },
                  { additionalProperties: false },
                ),
              ),
              template_url: Type.String(),
              type: Type.Optional(Type.String()),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'images_mixin', additionalProperties: false },
)

export type ImagesMixin = Static<typeof ImagesMixinSchema>

export const IsEmbeddableSchema = Type.Boolean({ ref: 'is_embeddable' })

export type IsEmbeddable = Static<typeof IsEmbeddableSchema>

export const MidSchema = Type.String({ ref: 'mid' })

export type Mid = Static<typeof MidSchema>

export const MasterBrandLinkSchema = Type.Object(
  {
    master_brand: Type.Object(
      {
        href: Type.String(),
        master_brand: Type.Object(
          { href: Type.String(), mid: MidSchema, result_type: Type.String() },
          { additionalProperties: false },
        ),
        mid: MidSchema,
        result_type: Type.String(),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'master_brand_link', additionalProperties: false },
)

export type MasterBrandLink = Static<typeof MasterBrandLinkSchema>

export const PreviousNextMixinSchema = Type.Object(
  {
    previous_next: Type.Object(
      {
        next: Type.Optional(ReferenceSchema),
        previous: Type.Optional(ReferenceSchema),
        previous_next: Type.Object(
          { next: Type.Optional(ReferenceSchema), previous: Type.Optional(ReferenceSchema) },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'previous_next_mixin', additionalProperties: false },
)

export type PreviousNextMixin = Static<typeof PreviousNextMixinSchema>

export const FormatSchema = Type.Object(
  { '#text': Type.Optional(Type.String()), format_id: Type.Optional(Type.String()) },
  { ref: 'format', additionalProperties: false },
)

export type Format = Static<typeof FormatSchema>

export const ProgrammeFormatsSchema = Type.Object(
  { format: Type.Array(FormatSchema, { minItems: 1 }) },
  { ref: 'programme_formats', additionalProperties: false },
)

export type ProgrammeFormats = Static<typeof ProgrammeFormatsSchema>

export const ProgrammeTypeSchema = Type.Object(
  { value: Type.String() },
  { ref: 'programme_type', additionalProperties: false },
)

export type ProgrammeType = Static<typeof ProgrammeTypeSchema>

export const IsExternalSchema = Type.Boolean({ ref: 'is_external' })

export type IsExternal = Static<typeof IsExternalSchema>

export const PositionSchema = Type.Integer({ ref: 'position' })

export type Position = Static<typeof PositionSchema>

export const LongSchema = Type.String({ ref: 'long' })

export type Long = Static<typeof LongSchema>

export const MediumSchema = Type.String({ ref: 'medium' })

export type Medium = Static<typeof MediumSchema>

export const ShortSchema = Type.String({ ref: 'short' })

export type Short = Static<typeof ShortSchema>

export const SynopsesSchema = Type.Object(
  {
    long: Type.Optional(LongSchema),
    medium: Type.Optional(MediumSchema),
    short: Type.Optional(ShortSchema),
  },
  { ref: 'synopses', additionalProperties: false },
)

export type Synopses = Static<typeof SynopsesSchema>

export const UriSchema = Type.String({ ref: 'uri' })

export type Uri = Static<typeof UriSchema>

export const RelatedLinkSchema = Type.Object(
  {
    availability: Type.Optional(
      Type.Object(
        {
          end: Type.Optional(Type.String({ format: 'date-time' })),
          start: Type.Optional(Type.String({ format: 'date-time' })),
        },
        { additionalProperties: false },
      ),
    ),
    is_external: Type.Optional(IsExternalSchema),
    pid: PidSchema,
    position: Type.Optional(PositionSchema),
    synopses: Type.Optional(SynopsesSchema),
    title: Type.Optional(TitleSchema),
    type: Type.Optional(TypeSchema),
    uri: Type.Optional(UriSchema),
  },
  { ref: 'related_link', additionalProperties: false },
)

export type RelatedLink = Static<typeof RelatedLinkSchema>

export const RelatedLinksSchema = Type.Object(
  { related_link: Type.Optional(Type.Array(RelatedLinkSchema)) },
  { ref: 'related_links', additionalProperties: false },
)

export type RelatedLinks = Static<typeof RelatedLinksSchema>

export const ReleaseDateGroupSchema = Type.Object(
  {
    release_date: Type.Optional(Type.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' })),
    release_year: Type.Optional(Type.String({ pattern: '[0-9]{4}' })),
    release_year_month: Type.Optional(Type.String({ pattern: '[0-9]{4}-[0-9]{2}' })),
  },
  { ref: 'release_date_group', additionalProperties: false },
)

export type ReleaseDateGroup = Static<typeof ReleaseDateGroupSchema>

export const UpdatedTimeSchema = Type.String({ ref: 'updated_time', format: 'date-time' })

export type UpdatedTime = Static<typeof UpdatedTimeSchema>

export const BrandSchema = Type.Object(
  {
    alternate_images_mixin: Type.Optional(AlternateImagesMixinSchema),
    availability_mixin: Type.Optional(AvailabilityMixinSchema),
    contributions_mixin: Type.Optional(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    expected_child_count: Type.Optional(ExpectedChildCountSchema),
    franchises: Type.Optional(ReferenceSchema),
    genre_groupings: Type.Optional(GenreGroupingsTypeSchema),
    identifiers: Type.Optional(IdentifiersSchema),
    image_link: Type.Optional(ImageLinkSchema),
    images_mixin: Type.Optional(ImagesMixinSchema),
    is_embeddable: Type.Optional(IsEmbeddableSchema),
    items_for: Type.Optional(ReferenceSchema),
    master_brand_link: Type.Optional(MasterBrandLinkSchema),
    partner: PidSchema,
    pid: PidSchema,
    previous_next_mixin: Type.Optional(PreviousNextMixinSchema),
    programme_formats: Type.Optional(ProgrammeFormatsSchema),
    programme_type: Type.Optional(ProgrammeTypeSchema),
    related_links: Type.Optional(RelatedLinksSchema),
    release_date_group: Type.Optional(ReleaseDateGroupSchema),
    synopses: Type.Optional(SynopsesSchema),
    title: Type.Optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: Type.Optional(UriSchema),
  },
  { ref: 'brand', additionalProperties: false },
)

export type Brand = Static<typeof BrandSchema>

export const IdSchema = Type.Object(
  {
    '#text': Type.Optional(Type.String()),
    authority: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'id', additionalProperties: false },
)

export type Id = Static<typeof IdSchema>

export const IdsSchema = Type.Object(
  { id: Type.Array(IdSchema, { minItems: 1 }) },
  { ref: 'ids', additionalProperties: false },
)

export type Ids = Static<typeof IdsSchema>

export const IsAudioDescribedSchema = Type.Boolean({ ref: 'is_audio_described' })

export type IsAudioDescribed = Static<typeof IsAudioDescribedSchema>

export const IsBlankedSchema = Type.Boolean({ ref: 'is_blanked' })

export type IsBlanked = Static<typeof IsBlankedSchema>

export const IsCriticalSchema = Type.Boolean({ ref: 'is_critical' })

export type IsCritical = Static<typeof IsCriticalSchema>

export const IsRepeatSchema = Type.Boolean({ ref: 'is_repeat' })

export type IsRepeat = Static<typeof IsRepeatSchema>

export const IsSimulcastSchema = Type.Boolean({ ref: 'is_simulcast' })

export type IsSimulcast = Static<typeof IsSimulcastSchema>

export const TxTimeSchema = Type.Object(
  {
    credits_showing: Type.Optional(Type.String({ format: 'date-time' })),
    end: Type.Optional(Type.String({ format: 'date-time' })),
    start: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'tx_time', additionalProperties: false },
)

export type TxTime = Static<typeof TxTimeSchema>

export const BroadcastSchema = Type.Object(
  {
    ancestor_titles: Type.Optional(AncestorTitlesSchema),
    ancestors_titles: Type.Optional(AncestorsTitlesSchema),
    broadcast_of: Type.Optional(Type.Array(PidReferenceSchema)),
    identifiers: Type.Optional(IdentifiersSchema),
    ids: Type.Optional(IdsSchema),
    image_link: Type.Optional(ImageLinkSchema),
    images_mixin: Type.Optional(ImagesMixinSchema),
    is_audio_described: Type.Optional(IsAudioDescribedSchema),
    is_blanked: Type.Optional(IsBlankedSchema),
    is_critical: Type.Optional(IsCriticalSchema),
    is_repeat: Type.Optional(IsRepeatSchema),
    is_simulcast: Type.Optional(IsSimulcastSchema),
    partner: PidSchema,
    pid: PidSchema,
    published_time: Type.Optional(BroadcastTimeSchema),
    service: Type.Optional(ServiceReferenceSchema),
    tx_time: Type.Optional(TxTimeSchema),
    updated_time: Type.Optional(UpdatedTimeSchema),
  },
  { ref: 'broadcast', additionalProperties: false },
)

export type Broadcast = Static<typeof BroadcastSchema>

export const BroadcastOfSchema = PidReferenceSchema

export type BroadcastOf = Static<typeof BroadcastOfSchema>

export const SidSchema = Type.String({ ref: 'sid', pattern: '[a-z0-9A-Z_\\.\\-]+' })

export type Sid = Static<typeof SidSchema>

export const BroadcasterSchema = Type.Object(
  { href: Type.String(), result_type: Type.String(), sid: SidSchema },
  { ref: 'broadcaster', additionalProperties: false },
)

export type Broadcaster = Static<typeof BroadcasterSchema>

export const CaptionSchema = Type.String({ ref: 'caption' })

export type Caption = Static<typeof CaptionSchema>

export const CatalogueNumberSchema = Type.String({
  ref: 'catalogue_number',
  minLength: 1,
  maxLength: 32,
})

export type CatalogueNumber = Static<typeof CatalogueNumberSchema>

export const MusicCodeSchema = Type.String({ ref: 'music_code', minLength: 1, maxLength: 8 })

export type MusicCode = Static<typeof MusicCodeSchema>

export const OffsetInSchema = Type.Object(
  {
    href: Type.String(),
    offset: Type.Optional(Type.Integer()),
    position: Type.Optional(Type.Number()),
    programme: PidSchema,
    version: PidSchema,
  },
  { ref: 'offset_in', additionalProperties: false },
)

export type OffsetIn = Static<typeof OffsetInSchema>

export const OffsetsSchema = Type.Object(
  { offset_in: Type.Optional(Type.Array(OffsetInSchema)) },
  { ref: 'offsets', additionalProperties: false },
)

export type Offsets = Static<typeof OffsetsSchema>

export const PlayedInLinksSchema = Type.Object(
  {
    played_in: Type.Optional(
      Type.Object(
        {
          href: Type.Optional(Type.String()),
          played_in: Type.Optional(
            Type.Object(
              { href: Type.Optional(Type.String()), result_type: Type.Optional(Type.String()) },
              { additionalProperties: false },
            ),
          ),
          result_type: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'played_in_links', additionalProperties: false },
)

export type PlayedInLinks = Static<typeof PlayedInLinksSchema>

export const PlayEventSchema = Type.Object(
  {
    offset: Type.Optional(Type.Integer()),
    pid: PidSchema,
    played_in_links: Type.Optional(Type.Array(PlayedInLinksSchema)),
    position: Type.Optional(Type.Number()),
    synopses: Type.Optional(SynopsesSchema),
    title: Type.Optional(Type.String()),
  },
  { ref: 'play_event', additionalProperties: false },
)

export type PlayEvent = Static<typeof PlayEventSchema>

export const PlayEventsSchema = Type.Object(
  { play_event: Type.Optional(Type.Array(PlayEventSchema)) },
  { ref: 'play_events', additionalProperties: false },
)

export type PlayEvents = Static<typeof PlayEventsSchema>

export const PublisherSchema = Type.String({ ref: 'publisher', minLength: 1, maxLength: 255 })

export type Publisher = Static<typeof PublisherSchema>

export const RecordLabelSchema = Type.String({ ref: 'record_label', minLength: 1, maxLength: 255 })

export type RecordLabel = Static<typeof RecordLabelSchema>

export const RecordingDateSchema = Type.String({
  ref: 'recording_date',
  minLength: 4,
  maxLength: 10,
})

export type RecordingDate = Static<typeof RecordingDateSchema>

export const ReleaseTitleSchema = Type.String({
  ref: 'release_title',
  minLength: 1,
  maxLength: 255,
})

export type ReleaseTitle = Static<typeof ReleaseTitleSchema>

export const SnippetUrlSchema = Type.String({ ref: 'snippet_url' })

export type SnippetUrl = Static<typeof SnippetUrlSchema>

export const SourceMediaSchema = Type.String({ ref: 'source_media', minLength: 1, maxLength: 64 })

export type SourceMedia = Static<typeof SourceMediaSchema>

export const TrackNumberSchema = Type.String({ ref: 'track_number', minLength: 1, maxLength: 8 })

export type TrackNumber = Static<typeof TrackNumberSchema>

export const TrackSideSchema = Type.String({ ref: 'track_side', minLength: 1, maxLength: 8 })

export type TrackSide = Static<typeof TrackSideSchema>

export const ItemSchema = Type.Object(
  {
    catalogue_number: Type.Optional(CatalogueNumberSchema),
    contributions_mixin: Type.Optional(ContributionsMixinSchema),
    duration: Type.Optional(Type.Number()),
    identifiers: Type.Optional(IdentifiersSchema),
    ids: Type.Optional(IdsSchema),
    images_mixin: Type.Optional(ImagesMixinSchema),
    item_of: Type.Optional(ReferenceSchema),
    music_code: Type.Optional(MusicCodeSchema),
    offsets: Type.Optional(OffsetsSchema),
    partner: PidSchema,
    pid: PidSchema,
    play_events: Type.Optional(PlayEventsSchema),
    publisher: Type.Optional(PublisherSchema),
    record_label: Type.Optional(RecordLabelSchema),
    recording_date: Type.Optional(RecordingDateSchema),
    release_title: Type.Optional(ReleaseTitleSchema),
    snippet_url: Type.Optional(SnippetUrlSchema),
    source_media: Type.Optional(SourceMediaSchema),
    synopses: Type.Optional(SynopsesSchema),
    title: Type.Optional(TitleSchema),
    track_number: Type.Optional(TrackNumberSchema),
    track_side: Type.Optional(TrackSideSchema),
    type: Type.Optional(Type.String()),
    updated_time: Type.Optional(UpdatedTimeSchema),
  },
  { ref: 'item', additionalProperties: false },
)

export type Item = Static<typeof ItemSchema>

export const ChapterSchema = ItemSchema

export type Chapter = Static<typeof ChapterSchema>

export const DeprecatedReferenceElementSchema = Type.Intersect(
  [ReferenceAttributesSchema, DeprecationAttributesSchema],
  { ref: 'deprecatedReferenceElement' },
)

export type DeprecatedReferenceElement = Static<typeof DeprecatedReferenceElementSchema>

export const GenreGroupsTypeSchema = Type.Intersect(
  [
    DeprecatedReferenceElementSchema,
    Type.Object({ genre_group: Type.Optional(Type.Array(GenreGroupSchema)) }),
  ],
  { ref: 'genreGroupsType' },
)

export type GenreGroupsType = Static<typeof GenreGroupsTypeSchema>

export const MediaTypeSchema = Type.Union([Type.Literal('Video'), Type.Literal('Audio')], {
  ref: 'media_type',
})

export type MediaType = Static<typeof MediaTypeSchema>

export const OriginalVersionDurationSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Object(
        {
          duration: Type.Optional(
            Type.String({
              pattern:
                '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
            }),
          ),
          href: Type.String(),
          pid: PidSchema,
          version: Type.Optional(
            Type.Object(
              {
                duration: Type.Optional(
                  Type.String({
                    pattern:
                      '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
                  }),
                ),
                href: Type.String(),
                pid: PidSchema,
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'original_version_duration', additionalProperties: false },
)

export type OriginalVersionDuration = Static<typeof OriginalVersionDurationSchema>

export const VersionAvailabilitySchema = Type.Object(
  {
    availability: Type.Object(
      {
        availability: Type.Object(
          {
            availability_end: Type.Optional(Type.String({ format: 'date-time' })),
            availability_start: Type.Optional(Type.String({ format: 'date-time' })),
            available_media_sets: AvailableMediaSetsSchema,
            status: Type.Optional(Type.String()),
          },
          { additionalProperties: false },
        ),
        availability_end: Type.Optional(Type.String({ format: 'date-time' })),
        availability_start: Type.Optional(Type.String({ format: 'date-time' })),
        available_media_sets: AvailableMediaSetsSchema,
        status: Type.Optional(Type.String()),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'version_availability', additionalProperties: false },
)

export type VersionAvailability = Static<typeof VersionAvailabilitySchema>

export const VersionAvailabilityMixinSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Array(
        Type.Object(
          {
            availabilities: Type.Optional(
              Type.Array(
                Type.Object(
                  { version_availability: Type.Array(VersionAvailabilitySchema, { minItems: 1 }) },
                  { additionalProperties: false },
                ),
              ),
            ),
            competition_warning: Type.Optional(Type.String()),
            duration: Type.Optional(
              Type.String({
                pattern:
                  '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
              }),
            ),
            guidance_warnings: Type.Optional(GuidanceWarningsSchema),
            pid: Type.Optional(PidSchema),
            types: Type.Array(
              Type.Object(
                { type: Type.Optional(Type.Array(Type.String())) },
                { additionalProperties: false },
              ),
              { minItems: 1 },
            ),
            version: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    availabilities: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            version_availability: Type.Array(VersionAvailabilitySchema, {
                              minItems: 1,
                            }),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    competition_warning: Type.Optional(Type.String()),
                    duration: Type.Optional(
                      Type.String({
                        pattern:
                          '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
                      }),
                    ),
                    guidance_warnings: Type.Optional(GuidanceWarningsSchema),
                    pid: Type.Optional(PidSchema),
                    types: Type.Array(
                      Type.Object(
                        { type: Type.Optional(Type.Array(Type.String())) },
                        { additionalProperties: false },
                      ),
                      { minItems: 1 },
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'version_availability_mixin', additionalProperties: false },
)

export type VersionAvailabilityMixin = Static<typeof VersionAvailabilityMixinSchema>

export const VersionsSchema = Type.Object(
  { available: Type.Integer(), version_availability_mixin: VersionAvailabilityMixinSchema },
  { ref: 'versions', additionalProperties: false },
)

export type Versions = Static<typeof VersionsSchema>

export const VersionsMixinSchema = Type.Object(
  {
    available_simulcasts: Type.Optional(AvailableSimulcastsSchema),
    available_versions: Type.Optional(AvailableVersionsSchema),
    available_webcasts: Type.Optional(AvailableWebcastsSchema),
    versions: Type.Optional(Type.Array(VersionsSchema)),
  },
  { ref: 'versions_mixin', additionalProperties: false },
)

export type VersionsMixin = Static<typeof VersionsMixinSchema>

export const ClipSchema = Type.Object(
  {
    advertising_allowed: AdvertisingAllowedSchema,
    alternate_images_mixin: Type.Optional(AlternateImagesMixinSchema),
    ancestor_titles: Type.Optional(AncestorTitlesSchema),
    ancestors: Type.Optional(ReferenceSchema),
    ancestors_titles: Type.Optional(AncestorsTitlesSchema),
    availability_mixin: Type.Optional(AvailabilityMixinSchema),
    caption: Type.Optional(CaptionSchema),
    clip_of: Type.Optional(PidReferenceSchema),
    contributions_mixin: Type.Optional(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    genre_groupings: Type.Optional(GenreGroupingsTypeSchema),
    genre_groups: Type.Optional(GenreGroupsTypeSchema),
    identifiers: Type.Optional(IdentifiersSchema),
    image_link: Type.Optional(ImageLinkSchema),
    images_mixin: Type.Optional(ImagesMixinSchema),
    is_embeddable: Type.Optional(IsEmbeddableSchema),
    items_for: Type.Optional(ReferenceSchema),
    master_brand_link: Type.Optional(MasterBrandLinkSchema),
    media_type: Type.Optional(MediaTypeSchema),
    original_version_duration: Type.Optional(OriginalVersionDurationSchema),
    partner: PidSchema,
    pid: PidSchema,
    previous_next_mixin: Type.Optional(PreviousNextMixinSchema),
    programme_formats: Type.Optional(ProgrammeFormatsSchema),
    related_links: Type.Optional(RelatedLinksSchema),
    release_date_group: Type.Optional(ReleaseDateGroupSchema),
    synopses: Type.Optional(SynopsesSchema),
    title: Type.Optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: Type.Optional(UriSchema),
    versions_mixin: Type.Optional(VersionsMixinSchema),
  },
  { ref: 'clip', additionalProperties: false },
)

export type Clip = Static<typeof ClipSchema>

export const ClipOfSchema = PidReferenceSchema

export type ClipOf = Static<typeof ClipOfSchema>

export const CodeSchema = Type.String({ ref: 'code' })

export type Code = Static<typeof CodeSchema>

export const ForProgrammeSchema = Type.Object(
  { href: Type.Optional(Type.String()) },
  { ref: 'for_programme', additionalProperties: false },
)

export type ForProgramme = Static<typeof ForProgrammeSchema>

export const ForProgrammesSchema = Type.Object(
  { for_programme: Type.Optional(Type.Array(ForProgrammeSchema)) },
  { ref: 'for_programmes', additionalProperties: false },
)

export type ForProgrammes = Static<typeof ForProgrammesSchema>

export const ScheduledSchema = Type.Object(
  {
    end: Type.Optional(Type.String({ format: 'date-time' })),
    start: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'scheduled', additionalProperties: false },
)

export type Scheduled = Static<typeof ScheduledSchema>

export const UrlKeySchema = Type.String({ ref: 'url_key' })

export type UrlKey = Static<typeof UrlKeySchema>

export const GroupBodySchema = Type.Object(
  {
    alternate_images_mixin: Type.Optional(AlternateImagesMixinSchema),
    embargoed: EmbargoedSchema,
    for_programmes: Type.Optional(ForProgrammesSchema),
    identifiers: Type.Optional(IdentifiersSchema),
    ids: Type.Optional(IdsSchema),
    images_mixin: Type.Optional(ImagesMixinSchema),
    master_brand_link: Type.Optional(MasterBrandLinkSchema),
    partner: PidSchema,
    pid: PidSchema,
    related_links: Type.Optional(RelatedLinksSchema),
    scheduled: Type.Optional(ScheduledSchema),
    synopses: Type.Optional(SynopsesSchema),
    title: Type.Optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    url_key: Type.Optional(UrlKeySchema),
  },
  { ref: 'group-body', additionalProperties: false },
)

export type GroupBody = Static<typeof GroupBodySchema>

export const CollectionSchema = GroupBodySchema

export type Collection = Static<typeof CollectionSchema>

export const CompetitionWarningSchema = Type.Boolean({ ref: 'competition_warning' })

export type CompetitionWarning = Static<typeof CompetitionWarningSchema>

export const ContextSchema = Type.Object(
  {
    cascades_to_descendants: Type.Optional(Type.Boolean()),
    href: Type.Optional(Type.String()),
    pid: PidSchema,
    result_type: Type.String(),
  },
  { ref: 'context', additionalProperties: false },
)

export type Context = Static<typeof ContextSchema>

export const ContributorNameSchema = Type.Object(
  {
    name: Type.Object(
      {
        family: Type.Optional(Type.String()),
        given: Type.Optional(Type.String()),
        lang: Type.Optional(Type.String()),
        name: Type.Object(
          {
            family: Type.Optional(Type.String()),
            given: Type.Optional(Type.String()),
            lang: Type.Optional(Type.String()),
            presentation: Type.Optional(Type.String()),
            title: Type.Optional(Type.String()),
          },
          { additionalProperties: false },
        ),
        presentation: Type.Optional(Type.String()),
        title: Type.Optional(Type.String()),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'contributor_name', additionalProperties: false },
)

export type ContributorName = Static<typeof ContributorNameSchema>

export const ContributorToSchema = Type.Object(
  { href: Type.String(), result_type: Type.String() },
  { ref: 'contributor_to', additionalProperties: false },
)

export type ContributorTo = Static<typeof ContributorToSchema>

export const DisambiguationSchema = Type.String({ ref: 'disambiguation' })

export type Disambiguation = Static<typeof DisambiguationSchema>

export const ContributorSchema = Type.Object(
  {
    contributor_name: Type.Optional(ContributorNameSchema),
    contributor_to: Type.Optional(Type.Array(ContributorToSchema)),
    disambiguation: Type.Optional(DisambiguationSchema),
    href: Type.Optional(Type.String()),
    identifiers: Type.Optional(IdentifiersSchema),
    ids: Type.Optional(IdsSchema),
    partner: PidSchema,
    pid: PidSchema,
    type: Type.Optional(TypeSchema),
  },
  { ref: 'contributor', additionalProperties: false },
)

export type Contributor = Static<typeof ContributorSchema>

export const CreditsTimeSchema = Type.Object(
  {
    squeeze_end: Type.Optional(Type.String({ format: 'date-time' })),
    squeeze_start: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'credits_time', additionalProperties: false },
)

export type CreditsTime = Static<typeof CreditsTimeSchema>

export const DatumSchema = Type.String({ ref: 'datum' })

export type Datum = Static<typeof DatumSchema>

export const DataSchema = Type.Object(
  { datum: Type.Optional(DatumSchema) },
  { ref: 'data', additionalProperties: false },
)

export type Data = Static<typeof DataSchema>

export const DateRange2Schema = DateRangeSchema

export type DateRange2 = Static<typeof DateRange2Schema>

export const DependencyOnSchema = Type.Object(
  { filter: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'dependency_on', additionalProperties: false },
)

export type DependencyOn = Static<typeof DependencyOnSchema>

export const DeprecatedSchema = Type.Object(
  {
    deprecated_since: Type.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' }),
    name: Type.String(),
    replaced_by: Type.Optional(Type.String()),
    replacement_type: Type.Optional(Type.String()),
    type: Type.String(),
  },
  { ref: 'deprecated', additionalProperties: false },
)

export type Deprecated = Static<typeof DeprecatedSchema>

export const DeprecationsSchema = Type.Object(
  { deprecated: Type.Optional(Type.Array(DeprecatedSchema)) },
  { ref: 'deprecations', additionalProperties: false },
)

export type Deprecations = Static<typeof DeprecationsSchema>

export const DescriptionSchema = Type.String({ ref: 'description' })

export type Description = Static<typeof DescriptionSchema>

export const DimensionsSchema = Type.Object(
  { height: Type.Optional(Type.Integer()), width: Type.Optional(Type.Integer()) },
  { ref: 'dimensions', additionalProperties: false },
)

export type Dimensions = Static<typeof DimensionsSchema>

export const EndSchema = Type.String({ ref: 'end', format: 'date-time' })

export type End = Static<typeof EndSchema>

export const EndTimeSchema = Type.String({ ref: 'end_time', format: 'date-time' })

export type EndTime = Static<typeof EndTimeSchema>

export const HasGuidanceSchema = Type.Boolean({ ref: 'has_guidance' })

export type HasGuidance = Static<typeof HasGuidanceSchema>

export const IsStackedSchema = Type.Boolean({ ref: 'is_stacked' })

export type IsStacked = Static<typeof IsStackedSchema>

export const EpisodeSchema = Type.Object(
  {
    advertising_allowed: AdvertisingAllowedSchema,
    alternate_images_mixin: Type.Optional(AlternateImagesMixinSchema),
    ancestor_titles: Type.Optional(AncestorTitlesSchema),
    ancestors: Type.Optional(ReferenceSchema),
    ancestors_titles: Type.Optional(AncestorsTitlesSchema),
    availability_mixin: Type.Optional(AvailabilityMixinSchema),
    contributions_mixin: Type.Optional(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    episode_of: Type.Optional(PidReferenceSchema),
    genre_groupings: Type.Optional(GenreGroupingsTypeSchema),
    genre_groups: Type.Optional(GenreGroupsTypeSchema),
    has_guidance: Type.Optional(HasGuidanceSchema),
    identifiers: Type.Optional(IdentifiersSchema),
    image_link: Type.Optional(ImageLinkSchema),
    images_mixin: Type.Optional(ImagesMixinSchema),
    is_embeddable: Type.Optional(IsEmbeddableSchema),
    is_stacked: Type.Optional(IsStackedSchema),
    items_for: Type.Optional(ReferenceSchema),
    master_brand_link: Type.Optional(MasterBrandLinkSchema),
    media_type: Type.Optional(MediaTypeSchema),
    original_version_duration: Type.Optional(OriginalVersionDurationSchema),
    partner: PidSchema,
    pid: PidSchema,
    presentation_title: Type.Optional(PresentationTitleSchema),
    previous_next_mixin: Type.Optional(PreviousNextMixinSchema),
    programme_formats: Type.Optional(ProgrammeFormatsSchema),
    programme_type: Type.Optional(ProgrammeTypeSchema),
    related_links: Type.Optional(RelatedLinksSchema),
    release_date_group: Type.Optional(ReleaseDateGroupSchema),
    synopses: Type.Optional(SynopsesSchema),
    title: Type.Optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: Type.Optional(UriSchema),
    versions_mixin: Type.Optional(VersionsMixinSchema),
  },
  { ref: 'episode', additionalProperties: false },
)

export type Episode = Static<typeof EpisodeSchema>

export const EpisodeOfSchema = PidReferenceSchema

export type EpisodeOf = Static<typeof EpisodeOfSchema>

export const ErrorNameSchema = Type.String({ ref: 'error-name' })

export type ErrorName = Static<typeof ErrorNameSchema>

export const ExprSchema = Type.String({ ref: 'expr' })

export type Expr = Static<typeof ExprSchema>

export const FormatStringSchema = Type.String({ ref: 'format-string' })

export type FormatString = Static<typeof FormatStringSchema>

export const MessageSchema = Type.String({ ref: 'message' })

export type Message = Static<typeof MessageSchema>

export const RetryableSchema = Type.Boolean({ ref: 'retryable' })

export type Retryable = Static<typeof RetryableSchema>

export const XqueryVersionSchema = Type.Union(
  [Type.Literal('1.0-ml'), Type.Literal('0.9-ml'), Type.Literal('1.0'), Type.Literal('XSLT')],
  { ref: 'xquery-version', description: 'The XQuery language version.' },
)

export type XqueryVersion = Static<typeof XqueryVersionSchema>

export const ErrorSchema = Type.Object(
  {
    code: CodeSchema,
    data: DataSchema,
    'error-name': ErrorNameSchema,
    expr: ExprSchema,
    'format-string': FormatStringSchema,
    message: MessageSchema,
    retryable: RetryableSchema,
    'xquery-version': XqueryVersionSchema,
  },
  { ref: 'error', additionalProperties: false },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorsSchema = Type.Object(
  { error: Type.Optional(ErrorSchema) },
  { ref: 'errors', additionalProperties: false },
)

export type Errors = Static<typeof ErrorsSchema>

export const ReleaseStatusTypeSchema = Type.Union(
  [
    Type.Literal('alpha'),
    Type.Literal('beta'),
    Type.Literal('supported'),
    Type.Literal('deprecated'),
  ],
  { ref: 'release_status_type' },
)

export type ReleaseStatusType = Static<typeof ReleaseStatusTypeSchema>

export const OptionSchema = Type.Object(
  {
    href: Type.Optional(Type.String()),
    release_status: Type.Optional(ReleaseStatusTypeSchema),
    title: Type.String(),
    value: Type.String(),
  },
  { ref: 'option', additionalProperties: false },
)

export type Option = Static<typeof OptionSchema>

export const ProhibitsSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.Array(Type.Object({ name: Type.String() }, { additionalProperties: false })),
    ),
    mixin: Type.Optional(
      Type.Array(
        Type.Object(
          {
            filter: Type.Optional(
              Type.Array(Type.Object({ name: Type.String() }, { additionalProperties: false })),
            ),
            mixin: Type.Optional(
              Type.Array(Type.Object({ name: Type.String() }, { additionalProperties: false })),
            ),
            name: Type.String(),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'prohibits', additionalProperties: false },
)

export type Prohibits = Static<typeof ProhibitsSchema>

export const FilterSchema = Type.Object(
  {
    default: Type.Optional(Type.String()),
    depends_on: Type.Optional(Type.String()),
    deprecated: Type.Optional(Type.Boolean()),
    deprecated_since: Type.Optional(Type.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' })),
    guaranteed_until: Type.Optional(Type.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' })),
    max_value: Type.Optional(Type.Integer()),
    min_value: Type.Optional(Type.Integer()),
    multiple_values: Type.Optional(Type.Boolean()),
    name: Type.String(),
    option: Type.Optional(Type.Array(OptionSchema)),
    prefer: Type.Optional(Type.String()),
    prohibits: Type.Optional(Type.Array(ProhibitsSchema)),
    release_status: Type.Optional(ReleaseStatusTypeSchema),
    replaced_by: Type.Optional(Type.String()),
    required: Type.Optional(Type.Boolean()),
    title: Type.String(),
    type: Type.String(),
  },
  { ref: 'filter', additionalProperties: false },
)

export type Filter = Static<typeof FilterSchema>

export const UnstableFiltersSchema = Type.Object(
  { filter: Type.Optional(Type.Array(FilterSchema)) },
  { ref: 'unstable_filters', additionalProperties: false },
)

export type UnstableFilters = Static<typeof UnstableFiltersSchema>

export const FiltersSchema = Type.Object(
  {
    filter: Type.Optional(Type.Array(FilterSchema)),
    unstable_filters: Type.Optional(UnstableFiltersSchema),
  },
  { ref: 'filters', additionalProperties: false },
)

export type Filters = Static<typeof FiltersSchema>

export const MixinSchema = Type.Object(
  {
    affected_by: Type.Optional(Type.Array(AffectedBySchema)),
    dependency_on: Type.Optional(Type.Array(DependencyOnSchema)),
    depends_on: Type.Optional(Type.String()),
    deprecated: Type.Optional(Type.Boolean()),
    deprecated_since: Type.Optional(Type.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' })),
    guaranteed_until: Type.Optional(Type.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' })),
    href: Type.Optional(Type.String()),
    name: Type.String(),
    prohibits: Type.Optional(Type.Array(ProhibitsSchema)),
    release_status: Type.Optional(ReleaseStatusTypeSchema),
    replaced_by: Type.Optional(Type.String()),
    title: Type.String(),
  },
  { ref: 'mixin', additionalProperties: false },
)

export type Mixin = Static<typeof MixinSchema>

export const UnstableMixinsSchema = Type.Object(
  { mixin: Type.Optional(Type.Array(MixinSchema)) },
  { ref: 'unstable_mixins', additionalProperties: false },
)

export type UnstableMixins = Static<typeof UnstableMixinsSchema>

export const MixinsSchema = Type.Object(
  {
    mixin: Type.Optional(Type.Array(MixinSchema)),
    unstable_mixins: Type.Optional(UnstableMixinsSchema),
  },
  { ref: 'mixins', additionalProperties: false },
)

export type Mixins = Static<typeof MixinsSchema>

export const SortDirectionSchema = Type.Object(
  { href: Type.String(), is_default: Type.String(), name: Type.String(), value: Type.String() },
  { ref: 'sort_direction', additionalProperties: false },
)

export type SortDirection = Static<typeof SortDirectionSchema>

export const SortSchema = Type.Object(
  {
    deprecated: Type.Optional(Type.Boolean()),
    deprecated_since: Type.Optional(Type.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' })),
    guaranteed_until: Type.Optional(Type.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' })),
    is_default: Type.Optional(Type.String()),
    name: Type.String(),
    release_status: Type.Optional(ReleaseStatusTypeSchema),
    replaced_by: Type.Optional(Type.String()),
    sort_direction: Type.Optional(Type.Array(SortDirectionSchema)),
    title: Type.String(),
  },
  { ref: 'sort', additionalProperties: false },
)

export type Sort = Static<typeof SortSchema>

export const UnstableSortsSchema = Type.Object(
  { sort: Type.Optional(Type.Array(SortSchema)) },
  { ref: 'unstable_sorts', additionalProperties: false },
)

export type UnstableSorts = Static<typeof UnstableSortsSchema>

export const SortsSchema = Type.Object(
  {
    sort: Type.Optional(Type.Array(SortSchema)),
    unstable_sorts: Type.Optional(UnstableSortsSchema),
  },
  { ref: 'sorts', additionalProperties: false },
)

export type Sorts = Static<typeof SortsSchema>

export const FeedSchema = Type.Object(
  {
    deprecations: Type.Optional(DeprecationsSchema),
    filters: Type.Optional(FiltersSchema),
    href: Type.String(),
    mixins: Type.Optional(MixinsSchema),
    name: Type.String(),
    rel: Type.String(),
    release_status: Type.Optional(ReleaseStatusTypeSchema),
    sorts: Type.Optional(SortsSchema),
    title: Type.String(),
  },
  { ref: 'feed', additionalProperties: false },
)

export type Feed = Static<typeof FeedSchema>

export const FeedsSchema = Type.Object(
  {
    deployment_root: Type.Optional(Type.String()),
    deprecations: Type.Optional(DeprecationsSchema),
    feed: Type.Optional(Type.Array(FeedSchema)),
  },
  { ref: 'feeds', additionalProperties: false },
)

export type Feeds = Static<typeof FeedsSchema>

export const FocusPointSchema = Type.Object(
  { x: Type.Optional(Type.Integer()), y: Type.Optional(Type.Integer()) },
  { ref: 'focus_point', additionalProperties: false },
)

export type FocusPoint = Static<typeof FocusPointSchema>

export const FranchiseSchema = GroupBodySchema

export type Franchise = Static<typeof FranchiseSchema>

export const FranchisesSchema = ReferenceSchema

export type Franchises = Static<typeof FranchisesSchema>

export const GallerySchema = GroupBodySchema

export type Gallery = Static<typeof GallerySchema>

export const GenreGroupingsSchema = GenreGroupingsTypeSchema

export type GenreGroupings = Static<typeof GenreGroupingsSchema>

export const GenreGroupsSchema = GenreGroupsTypeSchema

export type GenreGroups = Static<typeof GenreGroupsSchema>

export const HighlightSchema = ItemSchema

export type Highlight = Static<typeof HighlightSchema>

export const SizeSchema = Type.Object(
  { units: Type.Optional(Type.String()) },
  { ref: 'size', additionalProperties: false },
)

export type Size = Static<typeof SizeSchema>

export const SourceAssetSchema = Type.Object(
  {
    dimensions: Type.Optional(DimensionsSchema),
    focus_point: Type.Optional(FocusPointSchema),
    mime_type: Type.Optional(Type.String()),
    size: Type.Optional(SizeSchema),
    uri: Type.Optional(Type.String()),
  },
  { ref: 'source_asset', additionalProperties: false },
)

export type SourceAsset = Static<typeof SourceAssetSchema>

export const ImageSchema = Type.Object(
  {
    author: Type.Optional(Type.String()),
    embargoed: EmbargoedSchema,
    identifiers: Type.Optional(IdentifiersSchema),
    partner: PidSchema,
    pid: PidSchema,
    shoot_date: Type.Optional(Type.String({ format: 'date-time' })),
    source_asset: Type.Optional(SourceAssetSchema),
    synopses: Type.Optional(SynopsesSchema),
    template_url: Type.Optional(Type.String()),
    title: Type.Optional(TitleSchema),
    type: Type.Optional(Type.String()),
  },
  { ref: 'image', additionalProperties: false },
)

export type Image = Static<typeof ImageSchema>

export const IsConcreteSchema = Type.Boolean({ ref: 'is_concrete' })

export type IsConcrete = Static<typeof IsConcreteSchema>

export const IsDownloadableSchema = Type.Boolean({ ref: 'is_downloadable' })

export type IsDownloadable = Static<typeof IsDownloadableSchema>

export const IsSignedSchema = Type.Boolean({ ref: 'is_signed' })

export type IsSigned = Static<typeof IsSignedSchema>

export const IsStreamableSchema = Type.Boolean({ ref: 'is_streamable' })

export type IsStreamable = Static<typeof IsStreamableSchema>

export const ItemOfSchema = ReferenceSchema

export type ItemOf = Static<typeof ItemOfSchema>

export const ItemsForSchema = ReferenceSchema

export type ItemsFor = Static<typeof ItemsForSchema>

export const NameSchema = Type.String({ ref: 'name' })

export type Name = Static<typeof NameSchema>

export const MasterBrandSchema = Type.Object(
  {
    colour: Type.Optional(Type.String()),
    competition_warning: Type.Optional(
      Type.Object({ href: Type.String(), pid: PidSchema }, { additionalProperties: false }),
    ),
    ident: Type.Optional(Type.String()),
    identifiers: Type.Optional(IdentifiersSchema),
    image_link: Type.Optional(ImageLinkSchema),
    images_mixin: Type.Optional(ImagesMixinSchema),
    master_brand_date_range: Type.Optional(
      Type.Object(
        {
          end: Type.Optional(Type.String({ format: 'date-time' })),
          start: Type.Optional(Type.String({ format: 'date-time' })),
        },
        { additionalProperties: false },
      ),
    ),
    mid: MidSchema,
    name: Type.Optional(NameSchema),
    partner: PidSchema,
    position: Type.Optional(PositionSchema),
    synopses: Type.Optional(
      Type.Object(
        {
          long: Type.Optional(LongSchema),
          medium: Type.Optional(MediumSchema),
          short: Type.Optional(ShortSchema),
        },
        { additionalProperties: false },
      ),
    ),
    title: Type.Optional(TitleSchema),
    url_key: Type.Optional(Type.String()),
  },
  { ref: 'master_brand', additionalProperties: false },
)

export type MasterBrand = Static<typeof MasterBrandSchema>

export const MediaAvailabilityTimeSchema = DateRangeSchema

export type MediaAvailabilityTime = Static<typeof MediaAvailabilityTimeSchema>

export const MusicSchema = ItemSchema

export type Music = Static<typeof MusicSchema>

export const NextSchema = Type.Object(
  { href: Type.String() },
  { ref: 'next', additionalProperties: false },
)

export type Next = Static<typeof NextSchema>

export const PreviousSchema = Type.Object(
  { href: Type.String() },
  { ref: 'previous', additionalProperties: false },
)

export type Previous = Static<typeof PreviousSchema>

export const PaginationSchema = Type.Object(
  { next: Type.Optional(NextSchema), previous: Type.Optional(PreviousSchema) },
  { ref: 'pagination', additionalProperties: false },
)

export type Pagination = Static<typeof PaginationSchema>

export const PrioritySchema = Type.Integer({ ref: 'priority' })

export type Priority = Static<typeof PrioritySchema>

export const PromotedBySchema = Type.String({ ref: 'promoted_by' })

export type PromotedBy = Static<typeof PromotedBySchema>

export const PromotedForSchema = Type.String({ ref: 'promoted_for' })

export type PromotedFor = Static<typeof PromotedForSchema>

export const StartTimeSchema = Type.String({ ref: 'start_time', format: 'date-time' })

export type StartTime = Static<typeof StartTimeSchema>

export const UrlSchema = Type.String({ ref: 'url' })

export type Url = Static<typeof UrlSchema>

export const PromotionSchema = Type.Object(
  {
    context: Type.Optional(ContextSchema),
    end_time: Type.Optional(EndTimeSchema),
    identifiers: Type.Optional(IdentifiersSchema),
    partner: PidSchema,
    pid: PidSchema,
    priority: Type.Optional(PrioritySchema),
    promoted_by: Type.Optional(PromotedBySchema),
    promoted_for: Type.Optional(PromotedForSchema),
    promotion_of: Type.Optional(PidReferenceSchema),
    related_links: Type.Optional(RelatedLinksSchema),
    start_time: Type.Optional(StartTimeSchema),
    status: Type.Optional(StatusSchema),
    synopses: Type.Optional(SynopsesSchema),
    title: Type.Optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: Type.Optional(UriSchema),
    url: Type.Optional(UrlSchema),
  },
  { ref: 'promotion', additionalProperties: false },
)

export type Promotion = Static<typeof PromotionSchema>

export const SeriesSchema = Type.Object(
  {
    alternate_images_mixin: Type.Optional(AlternateImagesMixinSchema),
    ancestor_titles: Type.Optional(AncestorTitlesSchema),
    ancestors: Type.Optional(ReferenceSchema),
    ancestors_titles: Type.Optional(AncestorsTitlesSchema),
    availability_mixin: Type.Optional(AvailabilityMixinSchema),
    contributions_mixin: Type.Optional(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    expected_child_count: Type.Optional(ExpectedChildCountSchema),
    genre_groupings: Type.Optional(GenreGroupingsTypeSchema),
    identifiers: Type.Optional(IdentifiersSchema),
    image_link: Type.Optional(ImageLinkSchema),
    images_mixin: Type.Optional(ImagesMixinSchema),
    is_embeddable: Type.Optional(IsEmbeddableSchema),
    items_for: Type.Optional(ReferenceSchema),
    master_brand_link: Type.Optional(MasterBrandLinkSchema),
    partner: PidSchema,
    pid: PidSchema,
    previous_next_mixin: Type.Optional(PreviousNextMixinSchema),
    programme_formats: Type.Optional(ProgrammeFormatsSchema),
    programme_type: Type.Optional(ProgrammeTypeSchema),
    related_links: Type.Optional(RelatedLinksSchema),
    release_date_group: Type.Optional(ReleaseDateGroupSchema),
    series_of: Type.Optional(PidReferenceSchema),
    synopses: Type.Optional(SynopsesSchema),
    title: Type.Optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: Type.Optional(UriSchema),
  },
  { ref: 'series', additionalProperties: false },
)

export type Series = Static<typeof SeriesSchema>

export const RegionSchema = Type.String({ ref: 'region' })

export type Region = Static<typeof RegionSchema>

export const ServiceSchema = Type.Object(
  {
    date_range: Type.Optional(DateRangeSchema),
    description: Type.Optional(DescriptionSchema),
    identifiers: Type.Optional(IdentifiersSchema),
    ids: Type.Optional(IdsSchema),
    is_concrete: Type.Optional(IsConcreteSchema),
    is_downloadable: Type.Optional(IsDownloadableSchema),
    is_streamable: Type.Optional(IsStreamableSchema),
    master_brand_link: Type.Optional(MasterBrandLinkSchema),
    media_type: Type.Optional(MediaTypeSchema),
    name: Type.Optional(NameSchema),
    partner: PidSchema,
    region: Type.Optional(RegionSchema),
    sid: SidSchema,
    type: Type.Optional(TypeSchema),
    updated_time: Type.Optional(UpdatedTimeSchema),
  },
  { ref: 'service', additionalProperties: false },
)

export type Service = Static<typeof ServiceSchema>

export const TypesWithIdSchema = Type.Object(
  {
    types: Type.Object(
      {
        type: Type.Array(
          Type.Object(
            {
              id: Type.Optional(Type.String()),
              types: Type.Object(
                {
                  type: Type.Array(
                    Type.Object(
                      { id: Type.Optional(Type.String()) },
                      { additionalProperties: false },
                    ),
                    { minItems: 1 },
                  ),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false },
          ),
          { minItems: 1 },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'types_with_id', additionalProperties: false },
)

export type TypesWithId = Static<typeof TypesWithIdSchema>

export const VersionTypesWithIdSchema = Type.Object(
  {
    version_types: Type.Object(
      {
        version_type: Type.Array(
          Type.Object(
            {
              id: Type.Optional(Type.String()),
              version_types: Type.Object(
                {
                  version_type: Type.Array(
                    Type.Object(
                      { id: Type.Optional(Type.String()) },
                      { additionalProperties: false },
                    ),
                    { minItems: 1 },
                  ),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false },
          ),
          { minItems: 1 },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'version_types_with_id', additionalProperties: false },
)

export type VersionTypesWithId = Static<typeof VersionTypesWithIdSchema>

export const WarningSchema = Type.Object(
  {
    '#text': Type.Optional(Type.String()),
    short_description: Type.Optional(Type.String()),
    warning_code: Type.Optional(Type.String()),
  },
  { ref: 'warning', additionalProperties: false },
)

export type Warning = Static<typeof WarningSchema>

export const WarningTextSchema = Type.Object(
  { '#text': Type.Optional(Type.String()), length: Type.Optional(Type.String()) },
  { ref: 'warning_text', additionalProperties: false },
)

export type WarningText = Static<typeof WarningTextSchema>

export const WarningsSchema = Type.Object(
  {
    warning: Type.Optional(Type.Array(WarningSchema)),
    warning_text: Type.Optional(Type.Array(WarningTextSchema)),
  },
  { ref: 'warnings', additionalProperties: false },
)

export type Warnings = Static<typeof WarningsSchema>

export const VersionGroupSchema = Type.Object(
  {
    version: Type.Object(
      {
        aspect_ratio: Type.Optional(Type.String()),
        competition_warning: Type.Optional(CompetitionWarningSchema),
        duration: Type.Optional(
          Type.String({
            pattern:
              '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
          }),
        ),
        identifiers: Type.Optional(IdentifiersSchema),
        ids: Type.Optional(IdsSchema),
        pid: PidSchema,
        types_with_id: Type.Optional(TypesWithIdSchema),
        updated_time: UpdatedTimeSchema,
        version: Type.Object(
          {
            aspect_ratio: Type.Optional(Type.String()),
            competition_warning: Type.Optional(CompetitionWarningSchema),
            duration: Type.Optional(
              Type.String({
                pattern:
                  '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
              }),
            ),
            identifiers: Type.Optional(IdentifiersSchema),
            ids: Type.Optional(IdsSchema),
            pid: PidSchema,
            types_with_id: Type.Optional(TypesWithIdSchema),
            updated_time: UpdatedTimeSchema,
            version_of: Type.Optional(PidReferenceSchema),
            version_types_with_id: Type.Optional(VersionTypesWithIdSchema),
            warnings: Type.Optional(WarningsSchema),
          },
          { additionalProperties: false },
        ),
        version_of: Type.Optional(PidReferenceSchema),
        version_types_with_id: Type.Optional(VersionTypesWithIdSchema),
        warnings: Type.Optional(WarningsSchema),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'version_group', additionalProperties: false },
)

export type VersionGroup = Static<typeof VersionGroupSchema>

export const PublicationRightsSchema = Type.Object(
  {
    '#text': Type.Optional(Type.String()),
    context: Type.Optional(Type.String()),
    platform: Type.Optional(Type.String()),
    territory: Type.Optional(Type.String()),
    transport: Type.Optional(Type.String()),
  },
  { ref: 'publication_rights', additionalProperties: false },
)

export type PublicationRights = Static<typeof PublicationRightsSchema>

export const ScheduledPublicationRightsSchema = Type.Object(
  { publication_rights: Type.Optional(Type.Array(PublicationRightsSchema)) },
  { ref: 'scheduled_publication_rights', additionalProperties: false },
)

export type ScheduledPublicationRights = Static<typeof ScheduledPublicationRightsSchema>

export const WindowSchema = Type.Object(
  {
    accurate_programme_time: Type.Optional(DateRangeSchema),
    ancestor_titles: Type.Optional(AncestorTitlesSchema),
    ancestors_titles: Type.Optional(AncestorsTitlesSchema),
    identifiers: Type.Optional(IdentifiersSchema),
    ids: Type.Optional(IdsSchema),
    image_link: Type.Optional(ImageLinkSchema),
    images_mixin: Type.Optional(ImagesMixinSchema),
    media_availability_time: Type.Optional(DateRangeSchema),
    partner: PidSchema,
    pid: PidSchema,
    scheduled_publication_rights: Type.Optional(ScheduledPublicationRightsSchema),
    scheduled_time: Type.Optional(ScheduledTimeSchema),
    service: Type.Optional(ServiceReferenceSchema),
    updated_time: Type.Optional(UpdatedTimeSchema),
    window_of: Type.Optional(Type.Array(PidReferenceSchema)),
  },
  { ref: 'window', additionalProperties: false },
)

export type Window = Static<typeof WindowSchema>

export const ResultsSchema = Type.Object(
  {
    availability: Type.Optional(AvailabilitySchema),
    brand: Type.Optional(BrandSchema),
    broadcast: Type.Optional(BroadcastSchema),
    chapter: Type.Optional(ItemSchema),
    clip: Type.Optional(ClipSchema),
    collection: Type.Optional(GroupBodySchema),
    contributor: Type.Optional(ContributorSchema),
    episode: Type.Optional(EpisodeSchema),
    franchise: Type.Optional(GroupBodySchema),
    gallery: Type.Optional(GroupBodySchema),
    highlight: Type.Optional(ItemSchema),
    image: Type.Optional(ImageSchema),
    master_brand: Type.Optional(MasterBrandSchema),
    more_than: Type.Optional(Type.Integer()),
    music: Type.Optional(ItemSchema),
    other: Type.Optional(ItemSchema),
    page: Type.Integer(),
    page_size: Type.Integer(),
    promotion: Type.Optional(PromotionSchema),
    season: Type.Optional(GroupBodySchema),
    series: Type.Optional(SeriesSchema),
    service: Type.Optional(ServiceSchema),
    speech: Type.Optional(ItemSchema),
    total: Type.Optional(Type.Integer()),
    version_group: Type.Optional(VersionGroupSchema),
    window: Type.Optional(WindowSchema),
  },
  { ref: 'results', additionalProperties: false },
)

export type Results = Static<typeof ResultsSchema>

export const NitroSchema = Type.Object(
  {
    deprecations: Type.Optional(DeprecationsSchema),
    filters: Type.Optional(FiltersSchema),
    mixins: Type.Optional(MixinsSchema),
    pagination: Type.Optional(PaginationSchema),
    results: Type.Optional(ResultsSchema),
    sorts: Type.Optional(SortsSchema),
  },
  { ref: 'nitro' },
)

export type Nitro = Static<typeof NitroSchema>

export const OtherSchema = ItemSchema

export type Other = Static<typeof OtherSchema>

export const PartnerSchema = PidSchema

export type Partner = Static<typeof PartnerSchema>

export const PromotionOfSchema = PidReferenceSchema

export type PromotionOf = Static<typeof PromotionOfSchema>

export const PublishedTimeSchema = BroadcastTimeSchema

export type PublishedTime = Static<typeof PublishedTimeSchema>

export const ScheduleDateSchema = Type.String({
  ref: 'schedule_date',
  pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$',
})

export type ScheduleDate = Static<typeof ScheduleDateSchema>

export const SeasonSchema = GroupBodySchema

export type Season = Static<typeof SeasonSchema>

export const SeriesOfSchema = PidReferenceSchema

export type SeriesOf = Static<typeof SeriesOfSchema>

export const SpeechSchema = ItemSchema

export type Speech = Static<typeof SpeechSchema>

export const VersionOfSchema = PidReferenceSchema

export type VersionOf = Static<typeof VersionOfSchema>

export const WindowOfSchema = PidReferenceSchema

export type WindowOf = Static<typeof WindowOfSchema>

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
