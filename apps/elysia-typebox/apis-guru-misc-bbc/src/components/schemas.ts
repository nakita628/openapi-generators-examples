import { t } from 'elysia'

export const ErrorModelSchema = t.Object({
  fault: t.Optional(
    t.Object({
      detail: t.Optional(t.Object({ errorcode: t.Optional(t.String()) })),
      faultString: t.Optional(t.String()),
    }),
  ),
})

export const DateRangeSchema = t.Object(
  { end: t.Optional(t.Date()), start: t.Optional(t.Date()) },
  { additionalProperties: false },
)

export const AccurateProgrammeTimeSchema = DateRangeSchema

export const BroadcastTimeSchema = t.Intersect([
  DateRangeSchema,
  t.Object({
    duration: t.Optional(
      t.String({
        pattern:
          '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
      }),
    ),
  }),
])

export const AccurateTimeSchema = BroadcastTimeSchema

export const ActualStartSchema = t.Date()

export const AdvertisingAllowedSchema = t.String({ pattern: '[a-z0-9_]+' })

export const AffectedBySchema = t.Object(
  {
    filter: t.Optional(
      t.Array(
        t.Object(
          {
            description: t.String(),
            filter: t.Optional(
              t.Array(
                t.Object(
                  { description: t.String(), name: t.String() },
                  { additionalProperties: false },
                ),
              ),
            ),
            name: t.String(),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { additionalProperties: false },
)

export const AlternateImagesMixinSchema = t.Object(
  {
    alternate_images: t.Object(
      {
        alternate_image: t.Optional(
          t.Array(
            t.Object(
              {
                alternate_images: t.Object(
                  {
                    alternate_image: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            href: t.Optional(t.String()),
                            template_url: t.String(),
                            type: t.Optional(t.String()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
                href: t.Optional(t.String()),
                template_url: t.String(),
                type: t.Optional(t.String()),
              },
              { additionalProperties: false },
            ),
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const PidSchema = t.String({ pattern: '([a-z0-9\\.\\-]+|.*PID.*)' })

export const TitleSchema = t.String()

export const ContainersTitleSchema = t.String()

export const PresentationTitleSchema = t.String()

export const AncestorTitlesSchema = t.Object(
  {
    brand: t.Optional(
      t.Object({ pid: PidSchema, title: t.Optional(TitleSchema) }, { additionalProperties: false }),
    ),
    episode: t.Optional(
      t.Object(
        {
          brand: t.Optional(
            t.Object(
              { pid: PidSchema, title: t.Optional(TitleSchema) },
              { additionalProperties: false },
            ),
          ),
          containers_title: t.Optional(ContainersTitleSchema),
          episode: t.Optional(
            t.Object(
              {
                containers_title: t.Optional(ContainersTitleSchema),
                pid: PidSchema,
                presentation_title: t.Optional(PresentationTitleSchema),
                title: t.Optional(TitleSchema),
              },
              { additionalProperties: false },
            ),
          ),
          pid: PidSchema,
          presentation_title: t.Optional(PresentationTitleSchema),
          series: t.Optional(
            t.Array(
              t.Object(
                { pid: PidSchema, title: t.Optional(TitleSchema) },
                { additionalProperties: false },
              ),
              { maxItems: 5 },
            ),
          ),
          title: t.Optional(TitleSchema),
        },
        { additionalProperties: false },
      ),
    ),
    series: t.Optional(
      t.Array(
        t.Object(
          { pid: PidSchema, title: t.Optional(TitleSchema) },
          { additionalProperties: false },
        ),
        { maxItems: 5 },
      ),
    ),
  },
  { additionalProperties: false },
)

export const ReferenceAttributesSchema = t.Object(
  { href: t.String(), result_type: t.String() },
  { additionalProperties: false },
)

export const ReferenceSchema = t.Intersect([
  ReferenceAttributesSchema,
  t.Object({
    href_deprecated: t.Optional(t.Boolean()),
    result_type_deprecated: t.Optional(t.Boolean()),
  }),
])

export const AncestorsSchema = ReferenceSchema

export const AncestorsTitlesSchema = t.Object(
  {
    brand: t.Optional(
      t.Object({ pid: PidSchema, title: t.Optional(TitleSchema) }, { additionalProperties: false }),
    ),
    episode: t.Optional(
      t.Object(
        {
          brand: t.Optional(
            t.Object(
              { pid: PidSchema, title: t.Optional(TitleSchema) },
              { additionalProperties: false },
            ),
          ),
          containers_title: t.Optional(ContainersTitleSchema),
          episode: t.Optional(
            t.Object(
              {
                containers_title: t.Optional(ContainersTitleSchema),
                pid: PidSchema,
                presentation_title: t.Optional(PresentationTitleSchema),
                title: t.Optional(TitleSchema),
              },
              { additionalProperties: false },
            ),
          ),
          pid: PidSchema,
          presentation_title: t.Optional(PresentationTitleSchema),
          series: t.Optional(
            t.Array(
              t.Object(
                { pid: PidSchema, title: t.Optional(TitleSchema) },
                { additionalProperties: false },
              ),
              { maxItems: 5 },
            ),
          ),
          title: t.Optional(TitleSchema),
        },
        { additionalProperties: false },
      ),
    ),
    series: t.Optional(
      t.Array(
        t.Object(
          { pid: PidSchema, title: t.Optional(TitleSchema) },
          { additionalProperties: false },
        ),
        { maxItems: 5 },
      ),
    ),
  },
  { additionalProperties: false },
)

export const PidReferenceSchema = t.Object(
  {
    href: t.Optional(t.String()),
    pid: PidSchema,
    position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    result_type: t.String(),
  },
  { additionalProperties: false },
)

export const MediaProfileGroupSchema = t.Object(
  {
    '#text': t.Optional(t.String()),
    context: t.Optional(t.String()),
    pid: t.Optional(PidSchema),
    platform: t.Optional(t.String()),
    territory: t.Optional(t.String()),
    transport: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const MediaProfileGroupsSchema = t.Object(
  { media_profile_group: t.Optional(t.Array(MediaProfileGroupSchema)) },
  { additionalProperties: false },
)

export const ServiceReferenceSchema = t.Object(
  { href: t.String(), result_type: t.String(), sid: t.String() },
  { additionalProperties: false },
)

export const AvailabilityDebugSchema = t.Object(
  {
    availability_of: PidReferenceSchema,
    media_profile_groups: t.Optional(MediaProfileGroupsSchema),
    service: t.Optional(ServiceReferenceSchema),
    territory: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const AvailabilityOfSchema = t.Object(
  { href: t.String(), pid: PidSchema, result_type: t.String(), type: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const AvailabilityTypeSchema = t.UnionEnum(['ondemand', 'simulcast', 'webcast'], {
  default: undefined,
})

export const MediaSetSchema = t.String()

export const RevocationStatusSchema = t.String()

export const ScheduledTimeSchema = t.Object(
  { end: t.Optional(t.Date()), start: t.Optional(t.Date()) },
  { additionalProperties: false },
)

export const StatusSchema = t.String()

export const AvailabilitySchema = t.Object(
  {
    accurate_programme_time: t.Optional(DateRangeSchema),
    actual_start: t.Optional(ActualStartSchema),
    'availability-debug': t.Optional(AvailabilityDebugSchema),
    availability_of: t.Optional(t.Array(AvailabilityOfSchema)),
    availability_type: AvailabilityTypeSchema,
    media_availability_time: t.Optional(DateRangeSchema),
    media_set: t.Optional(t.Array(MediaSetSchema)),
    revocation_status: t.Optional(RevocationStatusSchema),
    scheduled_time: t.Optional(ScheduledTimeSchema),
    status: StatusSchema,
  },
  { additionalProperties: false },
)

export const AvailabilityMixinSchema = t.Object(
  {
    availability: t.Optional(
      t.Array(
        t.Object(
          {
            status: StatusSchema,
            version_types: t.Object(
              {
                version_type: t.Array(
                  t.Object(
                    {
                      end: t.Optional(t.Date()),
                      id: t.Optional(t.String()),
                      start: t.Optional(t.Date()),
                      version_type: t.Array(
                        t.Object(
                          {
                            availability: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    status: StatusSchema,
                                    version_types: t.Object(
                                      {
                                        version_type: t.Array(
                                          t.Object(
                                            {
                                              end: t.Optional(t.Date()),
                                              id: t.Optional(t.String()),
                                              start: t.Optional(t.Date()),
                                              version_type: t.Array(
                                                t.Object(
                                                  {
                                                    end: t.Optional(t.Date()),
                                                    id: t.Optional(t.String()),
                                                    start: t.Optional(t.Date()),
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
                            end: t.Optional(t.Date()),
                            id: t.Optional(t.String()),
                            start: t.Optional(t.Date()),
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
  { additionalProperties: false },
)

export const AvailableMediaSetsSchema = t.Object(
  {
    media_sets: t.Optional(
      t.Object(
        {
          media_set: t.Array(
            t.Object(
              {
                '#text': t.Optional(t.String()),
                media_sets: t.Optional(
                  t.Object(
                    {
                      media_set: t.Array(
                        t.Object(
                          { '#text': t.Optional(t.String()) },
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
  { additionalProperties: false },
)

export const AvailableVersionsMediaSetsSchema = t.Object(
  {
    media_sets: t.Optional(
      t.Object(
        {
          media_set: t.Array(
            t.Object(
              {
                actual_start: t.Optional(t.Date()),
                name: t.String(),
                territories: t.Optional(
                  t.Object(
                    {
                      media_sets: t.Optional(
                        t.Object(
                          {
                            media_set: t.Array(
                              t.Object(
                                {
                                  actual_start: t.Optional(t.Date()),
                                  name: t.String(),
                                  territories: t.Optional(
                                    t.Object(
                                      { territory: t.Optional(t.Array(t.String())) },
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
                      territory: t.Optional(t.Array(t.String())),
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
  { additionalProperties: false },
)

export const AvailableMixinsSchema = t.Object(
  {
    availabilities: t.Object(
      {
        availabilities: t.Object(
          {
            availability: t.Array(
              t.Object(
                {
                  accurate_end: t.Optional(t.Date()),
                  accurate_start: t.Optional(t.Date()),
                  available_versions_media_sets: AvailableVersionsMediaSetsSchema,
                  media_availability_end: t.Optional(t.Date()),
                  media_availability_start: t.Optional(t.Date()),
                  payment_type: t.Optional(t.String()),
                  scheduled_end: t.Optional(t.Date()),
                  scheduled_start: t.Optional(t.Date()),
                  status: t.Optional(t.String()),
                  type: t.Optional(t.String()),
                },
                { additionalProperties: false },
              ),
              { minItems: 1 },
            ),
            type: t.Optional(t.String()),
          },
          { additionalProperties: false },
        ),
        availability: t.Array(
          t.Object(
            {
              accurate_end: t.Optional(t.Date()),
              accurate_start: t.Optional(t.Date()),
              available_versions_media_sets: AvailableVersionsMediaSetsSchema,
              media_availability_end: t.Optional(t.Date()),
              media_availability_start: t.Optional(t.Date()),
              payment_type: t.Optional(t.String()),
              scheduled_end: t.Optional(t.Date()),
              scheduled_start: t.Optional(t.Date()),
              status: t.Optional(t.String()),
              type: t.Optional(t.String()),
            },
            { additionalProperties: false },
          ),
          { minItems: 1 },
        ),
        type: t.Optional(t.String()),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const WarningItemsSchema = t.Object(
  {
    warning: t.Optional(
      t.Array(
        t.Object(
          {
            '#text': t.Optional(t.String()),
            short_description: t.Optional(t.String()),
            warning: t.Optional(
              t.Array(
                t.Object(
                  {
                    '#text': t.Optional(t.String()),
                    short_description: t.Optional(t.String()),
                    warning_code: t.Optional(t.String()),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
            warning_code: t.Optional(t.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { additionalProperties: false },
)

export const WarningTextsSchema = t.Object(
  {
    warning_text: t.Optional(
      t.Array(
        t.Object(
          {
            '#text': t.Optional(t.String()),
            length: t.Optional(t.String()),
            warning_text: t.Optional(
              t.Array(
                t.Object(
                  { '#text': t.Optional(t.String()), length: t.Optional(t.String()) },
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
  { additionalProperties: false },
)

export const GuidanceWarningsSchema = t.Object(
  {
    warnings: t.Optional(
      t.Object(
        {
          warning_items: t.Optional(WarningItemsSchema),
          warning_texts: t.Optional(WarningTextsSchema),
          warnings: t.Optional(
            t.Object(
              {
                warning_items: t.Optional(WarningItemsSchema),
                warning_texts: t.Optional(WarningTextsSchema),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const AvailableVersionsElementSchema = t.Object(
  {
    version: t.Optional(
      t.Array(
        t.Object(
          {
            available_mixins: t.Optional(AvailableMixinsSchema),
            competition_warning: t.Optional(t.Boolean()),
            duration: t.Optional(
              t.String({
                pattern:
                  '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
              }),
            ),
            guidance_warnings: t.Optional(GuidanceWarningsSchema),
            pid: t.Optional(PidSchema),
            types: t.Array(
              t.Object({ type: t.Optional(t.Array(t.String())) }, { additionalProperties: false }),
              { minItems: 1 },
            ),
            version: t.Optional(
              t.Array(
                t.Object(
                  {
                    available_mixins: t.Optional(AvailableMixinsSchema),
                    competition_warning: t.Optional(t.Boolean()),
                    duration: t.Optional(
                      t.String({
                        pattern:
                          '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
                      }),
                    ),
                    guidance_warnings: t.Optional(GuidanceWarningsSchema),
                    pid: t.Optional(PidSchema),
                    types: t.Array(
                      t.Object(
                        { type: t.Optional(t.Array(t.String())) },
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
  { additionalProperties: false },
)

export const AvailableSimulcastsSchema = t.Object(
  {
    available: t.Integer({ maximum: 9007199254740991 }),
    available_versions_element: AvailableVersionsElementSchema,
  },
  { additionalProperties: false },
)

export const AvailableVersionsSchema = t.Object(
  {
    available: t.Integer({ maximum: 9007199254740991 }),
    available_versions_element: AvailableVersionsElementSchema,
  },
  { additionalProperties: false },
)

export const AvailableWebcastsSchema = t.Object(
  {
    available: t.Integer({ maximum: 9007199254740991 }),
    available_versions_element: AvailableVersionsElementSchema,
  },
  { additionalProperties: false },
)

export const ContributionsMixinContributorNameSchema = t.Object(
  {
    name: t.Object(
      {
        family: t.Optional(t.String()),
        given: t.Optional(t.String()),
        name: t.Object(
          {
            family: t.Optional(t.String()),
            given: t.Optional(t.String()),
            presentation: t.Optional(t.String()),
            title: t.Optional(t.String()),
          },
          { additionalProperties: false },
        ),
        presentation: t.Optional(t.String()),
        title: t.Optional(t.String()),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const TypeSchema = t.String()

export const ContributionsMixinContributorSchema = t.Object(
  {
    contributor: t.Object(
      {
        contributions_mixin_contributor_name: t.Optional(ContributionsMixinContributorNameSchema),
        contributor: t.Object(
          {
            contributions_mixin_contributor_name: t.Optional(
              ContributionsMixinContributorNameSchema,
            ),
            href: t.Optional(t.String()),
            type: t.Optional(TypeSchema),
          },
          { additionalProperties: false },
        ),
        href: t.Optional(t.String()),
        type: t.Optional(TypeSchema),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const ContributionsMixinContributionSchema = t.Object(
  {
    contribution: t.Object(
      {
        character_name: t.Optional(t.String()),
        contribution: t.Object(
          {
            character_name: t.Optional(t.String()),
            contributions_mixin_contributor: t.Optional(ContributionsMixinContributorSchema),
            credit_role: t.Optional(
              t.Object(
                { '#text': t.Optional(t.String()), id: t.Optional(t.String()) },
                { additionalProperties: false },
              ),
            ),
          },
          { additionalProperties: false },
        ),
        contributions_mixin_contributor: t.Optional(ContributionsMixinContributorSchema),
        credit_role: t.Optional(
          t.Object(
            { '#text': t.Optional(t.String()), id: t.Optional(t.String()) },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const ContributionsMixinSchema = t.Object(
  {
    contributions: t.Object(
      {
        contributions: t.Object(
          {
            contributions_mixin_contribution: t.Optional(
              t.Array(ContributionsMixinContributionSchema),
            ),
            href: t.Optional(t.String()),
          },
          { additionalProperties: false },
        ),
        contributions_mixin_contribution: t.Optional(t.Array(ContributionsMixinContributionSchema)),
        href: t.Optional(t.String()),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const EmbargoedSchema = t.UnionEnum(['true', 'false'], { default: undefined })

export const ExpectedChildCountSchema = t.Integer({ maximum: 9007199254740991 })

export const GenreSchema = t.Object(
  { '#text': t.Optional(t.String()), id: t.Optional(t.String()), type: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const GenreGroupSchema = t.Object(
  {
    genres: t.Object({ genre: t.Optional(t.Array(GenreSchema)) }, { additionalProperties: false }),
    id: t.Optional(t.String()),
    type: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const GenreGroupingsTypeSchema = t.Object(
  { genre_group: t.Optional(t.Array(GenreGroupSchema)) },
  { additionalProperties: false },
)

export const IdentifierSchema = t.Object(
  {
    '#text': t.Optional(t.String()),
    authority: t.Optional(t.String()),
    type: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const IdentifiersSchema = t.Object(
  { identifier: t.Array(IdentifierSchema, { minItems: 1 }) },
  { additionalProperties: false },
)

export const DeprecationAttributesSchema = t.Object(
  {
    deprecated: t.Boolean(),
    deprecated_since: t.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' }),
    replaced_by: t.String(),
  },
  { additionalProperties: false },
)

export const ImageLinkSchema = t.Object(
  {
    image: t.Union([
      DeprecationAttributesSchema,
      t.Object({
        image: t.Object(
          { pid: t.Optional(PidSchema), template_url: t.String() },
          { additionalProperties: false },
        ),
        pid: t.Optional(PidSchema),
        template_url: t.String(),
      }),
    ]),
  },
  { additionalProperties: false },
)

export const ImagesMixinSchema = t.Object(
  {
    images: t.Object(
      {
        image: t.Optional(
          t.Object(
            {
              href: t.Optional(t.String()),
              images: t.Object(
                {
                  image: t.Optional(
                    t.Object(
                      {
                        href: t.Optional(t.String()),
                        inherited_from: t.Optional(
                          t.Object(
                            { href: t.Optional(t.String()), result_type: t.Optional(t.String()) },
                            { additionalProperties: false },
                          ),
                        ),
                        template_url: t.String(),
                        type: t.Optional(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
              inherited_from: t.Optional(
                t.Object(
                  { href: t.Optional(t.String()), result_type: t.Optional(t.String()) },
                  { additionalProperties: false },
                ),
              ),
              template_url: t.String(),
              type: t.Optional(t.String()),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const IsEmbeddableSchema = t.Boolean()

export const MidSchema = t.String()

export const MasterBrandLinkSchema = t.Object(
  {
    master_brand: t.Object(
      {
        href: t.String(),
        master_brand: t.Object(
          { href: t.String(), mid: MidSchema, result_type: t.String() },
          { additionalProperties: false },
        ),
        mid: MidSchema,
        result_type: t.String(),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const PreviousNextMixinSchema = t.Object(
  {
    previous_next: t.Object(
      {
        next: t.Optional(ReferenceSchema),
        previous: t.Optional(ReferenceSchema),
        previous_next: t.Object(
          { next: t.Optional(ReferenceSchema), previous: t.Optional(ReferenceSchema) },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const FormatSchema = t.Object(
  { '#text': t.Optional(t.String()), format_id: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const ProgrammeFormatsSchema = t.Object(
  { format: t.Array(FormatSchema, { minItems: 1 }) },
  { additionalProperties: false },
)

export const ProgrammeTypeSchema = t.Object({ value: t.String() }, { additionalProperties: false })

export const IsExternalSchema = t.Boolean()

export const PositionSchema = t.Integer({ maximum: 9007199254740991 })

export const LongSchema = t.String()

export const MediumSchema = t.String()

export const ShortSchema = t.String()

export const SynopsesSchema = t.Object(
  {
    long: t.Optional(LongSchema),
    medium: t.Optional(MediumSchema),
    short: t.Optional(ShortSchema),
  },
  { additionalProperties: false },
)

export const UriSchema = t.String()

export const RelatedLinkSchema = t.Object(
  {
    availability: t.Optional(
      t.Object(
        { end: t.Optional(t.Date()), start: t.Optional(t.Date()) },
        { additionalProperties: false },
      ),
    ),
    is_external: t.Optional(IsExternalSchema),
    pid: PidSchema,
    position: t.Optional(PositionSchema),
    synopses: t.Optional(SynopsesSchema),
    title: t.Optional(TitleSchema),
    type: t.Optional(TypeSchema),
    uri: t.Optional(UriSchema),
  },
  { additionalProperties: false },
)

export const RelatedLinksSchema = t.Object(
  { related_link: t.Optional(t.Array(RelatedLinkSchema)) },
  { additionalProperties: false },
)

export const ReleaseDateGroupSchema = t.Object(
  {
    release_date: t.Optional(t.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' })),
    release_year: t.Optional(t.String({ pattern: '[0-9]{4}' })),
    release_year_month: t.Optional(t.String({ pattern: '[0-9]{4}-[0-9]{2}' })),
  },
  { additionalProperties: false },
)

export const UpdatedTimeSchema = t.Date()

export const BrandSchema = t.Object(
  {
    alternate_images_mixin: t.Optional(AlternateImagesMixinSchema),
    availability_mixin: t.Optional(AvailabilityMixinSchema),
    contributions_mixin: t.Optional(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    expected_child_count: t.Optional(ExpectedChildCountSchema),
    franchises: t.Optional(ReferenceSchema),
    genre_groupings: t.Optional(GenreGroupingsTypeSchema),
    identifiers: t.Optional(IdentifiersSchema),
    image_link: t.Optional(ImageLinkSchema),
    images_mixin: t.Optional(ImagesMixinSchema),
    is_embeddable: t.Optional(IsEmbeddableSchema),
    items_for: t.Optional(ReferenceSchema),
    master_brand_link: t.Optional(MasterBrandLinkSchema),
    partner: PidSchema,
    pid: PidSchema,
    previous_next_mixin: t.Optional(PreviousNextMixinSchema),
    programme_formats: t.Optional(ProgrammeFormatsSchema),
    programme_type: t.Optional(ProgrammeTypeSchema),
    related_links: t.Optional(RelatedLinksSchema),
    release_date_group: t.Optional(ReleaseDateGroupSchema),
    synopses: t.Optional(SynopsesSchema),
    title: t.Optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: t.Optional(UriSchema),
  },
  { additionalProperties: false },
)

export const IdSchema = t.Object(
  {
    '#text': t.Optional(t.String()),
    authority: t.Optional(t.String()),
    type: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const IdsSchema = t.Object(
  { id: t.Array(IdSchema, { minItems: 1 }) },
  { additionalProperties: false },
)

export const IsAudioDescribedSchema = t.Boolean()

export const IsBlankedSchema = t.Boolean()

export const IsCriticalSchema = t.Boolean()

export const IsRepeatSchema = t.Boolean()

export const IsSimulcastSchema = t.Boolean()

export const TxTimeSchema = t.Object(
  { credits_showing: t.Optional(t.Date()), end: t.Optional(t.Date()), start: t.Optional(t.Date()) },
  { additionalProperties: false },
)

export const BroadcastSchema = t.Object(
  {
    ancestor_titles: t.Optional(AncestorTitlesSchema),
    ancestors_titles: t.Optional(AncestorsTitlesSchema),
    broadcast_of: t.Optional(t.Array(PidReferenceSchema)),
    identifiers: t.Optional(IdentifiersSchema),
    ids: t.Optional(IdsSchema),
    image_link: t.Optional(ImageLinkSchema),
    images_mixin: t.Optional(ImagesMixinSchema),
    is_audio_described: t.Optional(IsAudioDescribedSchema),
    is_blanked: t.Optional(IsBlankedSchema),
    is_critical: t.Optional(IsCriticalSchema),
    is_repeat: t.Optional(IsRepeatSchema),
    is_simulcast: t.Optional(IsSimulcastSchema),
    partner: PidSchema,
    pid: PidSchema,
    published_time: t.Optional(BroadcastTimeSchema),
    service: t.Optional(ServiceReferenceSchema),
    tx_time: t.Optional(TxTimeSchema),
    updated_time: t.Optional(UpdatedTimeSchema),
  },
  { additionalProperties: false },
)

export const BroadcastOfSchema = PidReferenceSchema

export const SidSchema = t.String({ pattern: '[a-z0-9A-Z_\\.\\-]+' })

export const BroadcasterSchema = t.Object(
  { href: t.String(), result_type: t.String(), sid: SidSchema },
  { additionalProperties: false },
)

export const CaptionSchema = t.String()

export const CatalogueNumberSchema = t.String({ minLength: 1, maxLength: 32 })

export const MusicCodeSchema = t.String({ minLength: 1, maxLength: 8 })

export const OffsetInSchema = t.Object(
  {
    href: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    position: t.Optional(t.Number()),
    programme: PidSchema,
    version: PidSchema,
  },
  { additionalProperties: false },
)

export const OffsetsSchema = t.Object(
  { offset_in: t.Optional(t.Array(OffsetInSchema)) },
  { additionalProperties: false },
)

export const PlayedInLinksSchema = t.Object(
  {
    played_in: t.Optional(
      t.Object(
        {
          href: t.Optional(t.String()),
          played_in: t.Optional(
            t.Object(
              { href: t.Optional(t.String()), result_type: t.Optional(t.String()) },
              { additionalProperties: false },
            ),
          ),
          result_type: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const PlayEventSchema = t.Object(
  {
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pid: PidSchema,
    played_in_links: t.Optional(t.Array(PlayedInLinksSchema)),
    position: t.Optional(t.Number()),
    synopses: t.Optional(SynopsesSchema),
    title: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const PlayEventsSchema = t.Object(
  { play_event: t.Optional(t.Array(PlayEventSchema)) },
  { additionalProperties: false },
)

export const PublisherSchema = t.String({ minLength: 1, maxLength: 255 })

export const RecordLabelSchema = t.String({ minLength: 1, maxLength: 255 })

export const RecordingDateSchema = t.String({ minLength: 4, maxLength: 10 })

export const ReleaseTitleSchema = t.String({ minLength: 1, maxLength: 255 })

export const SnippetUrlSchema = t.String()

export const SourceMediaSchema = t.String({ minLength: 1, maxLength: 64 })

export const TrackNumberSchema = t.String({ minLength: 1, maxLength: 8 })

export const TrackSideSchema = t.String({ minLength: 1, maxLength: 8 })

export const ItemSchema = t.Object(
  {
    catalogue_number: t.Optional(CatalogueNumberSchema),
    contributions_mixin: t.Optional(ContributionsMixinSchema),
    duration: t.Optional(t.Number({ format: 'float' })),
    identifiers: t.Optional(IdentifiersSchema),
    ids: t.Optional(IdsSchema),
    images_mixin: t.Optional(ImagesMixinSchema),
    item_of: t.Optional(ReferenceSchema),
    music_code: t.Optional(MusicCodeSchema),
    offsets: t.Optional(OffsetsSchema),
    partner: PidSchema,
    pid: PidSchema,
    play_events: t.Optional(PlayEventsSchema),
    publisher: t.Optional(PublisherSchema),
    record_label: t.Optional(RecordLabelSchema),
    recording_date: t.Optional(RecordingDateSchema),
    release_title: t.Optional(ReleaseTitleSchema),
    snippet_url: t.Optional(SnippetUrlSchema),
    source_media: t.Optional(SourceMediaSchema),
    synopses: t.Optional(SynopsesSchema),
    title: t.Optional(TitleSchema),
    track_number: t.Optional(TrackNumberSchema),
    track_side: t.Optional(TrackSideSchema),
    type: t.Optional(t.String()),
    updated_time: t.Optional(UpdatedTimeSchema),
  },
  { additionalProperties: false },
)

export const ChapterSchema = ItemSchema

export const DeprecatedReferenceElementSchema = t.Intersect([
  ReferenceAttributesSchema,
  DeprecationAttributesSchema,
])

export const GenreGroupsTypeSchema = t.Intersect([
  DeprecatedReferenceElementSchema,
  t.Object({ genre_group: t.Optional(t.Array(GenreGroupSchema)) }),
])

export const MediaTypeSchema = t.UnionEnum(['Video', 'Audio'], { default: undefined })

export const OriginalVersionDurationSchema = t.Object(
  {
    version: t.Optional(
      t.Object(
        {
          duration: t.Optional(
            t.String({
              pattern:
                '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
            }),
          ),
          href: t.String(),
          pid: PidSchema,
          version: t.Optional(
            t.Object(
              {
                duration: t.Optional(
                  t.String({
                    pattern:
                      '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
                  }),
                ),
                href: t.String(),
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
  { additionalProperties: false },
)

export const VersionAvailabilitySchema = t.Object(
  {
    availability: t.Object(
      {
        availability: t.Object(
          {
            availability_end: t.Optional(t.Date()),
            availability_start: t.Optional(t.Date()),
            available_media_sets: AvailableMediaSetsSchema,
            status: t.Optional(t.String()),
          },
          { additionalProperties: false },
        ),
        availability_end: t.Optional(t.Date()),
        availability_start: t.Optional(t.Date()),
        available_media_sets: AvailableMediaSetsSchema,
        status: t.Optional(t.String()),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const VersionAvailabilityMixinSchema = t.Object(
  {
    version: t.Optional(
      t.Array(
        t.Object(
          {
            availabilities: t.Optional(
              t.Array(
                t.Object(
                  { version_availability: t.Array(VersionAvailabilitySchema, { minItems: 1 }) },
                  { additionalProperties: false },
                ),
              ),
            ),
            competition_warning: t.Optional(t.String()),
            duration: t.Optional(
              t.String({
                pattern:
                  '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
              }),
            ),
            guidance_warnings: t.Optional(GuidanceWarningsSchema),
            pid: t.Optional(PidSchema),
            types: t.Array(
              t.Object({ type: t.Optional(t.Array(t.String())) }, { additionalProperties: false }),
              { minItems: 1 },
            ),
            version: t.Optional(
              t.Array(
                t.Object(
                  {
                    availabilities: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            version_availability: t.Array(VersionAvailabilitySchema, {
                              minItems: 1,
                            }),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    competition_warning: t.Optional(t.String()),
                    duration: t.Optional(
                      t.String({
                        pattern:
                          '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
                      }),
                    ),
                    guidance_warnings: t.Optional(GuidanceWarningsSchema),
                    pid: t.Optional(PidSchema),
                    types: t.Array(
                      t.Object(
                        { type: t.Optional(t.Array(t.String())) },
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
  { additionalProperties: false },
)

export const VersionsSchema = t.Object(
  {
    available: t.Integer({ maximum: 9007199254740991 }),
    version_availability_mixin: VersionAvailabilityMixinSchema,
  },
  { additionalProperties: false },
)

export const VersionsMixinSchema = t.Object(
  {
    available_simulcasts: t.Optional(AvailableSimulcastsSchema),
    available_versions: t.Optional(AvailableVersionsSchema),
    available_webcasts: t.Optional(AvailableWebcastsSchema),
    versions: t.Optional(t.Array(VersionsSchema)),
  },
  { additionalProperties: false },
)

export const ClipSchema = t.Object(
  {
    advertising_allowed: AdvertisingAllowedSchema,
    alternate_images_mixin: t.Optional(AlternateImagesMixinSchema),
    ancestor_titles: t.Optional(AncestorTitlesSchema),
    ancestors: t.Optional(ReferenceSchema),
    ancestors_titles: t.Optional(AncestorsTitlesSchema),
    availability_mixin: t.Optional(AvailabilityMixinSchema),
    caption: t.Optional(CaptionSchema),
    clip_of: t.Optional(PidReferenceSchema),
    contributions_mixin: t.Optional(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    genre_groupings: t.Optional(GenreGroupingsTypeSchema),
    genre_groups: t.Optional(GenreGroupsTypeSchema),
    identifiers: t.Optional(IdentifiersSchema),
    image_link: t.Optional(ImageLinkSchema),
    images_mixin: t.Optional(ImagesMixinSchema),
    is_embeddable: t.Optional(IsEmbeddableSchema),
    items_for: t.Optional(ReferenceSchema),
    master_brand_link: t.Optional(MasterBrandLinkSchema),
    media_type: t.Optional(MediaTypeSchema),
    original_version_duration: t.Optional(OriginalVersionDurationSchema),
    partner: PidSchema,
    pid: PidSchema,
    previous_next_mixin: t.Optional(PreviousNextMixinSchema),
    programme_formats: t.Optional(ProgrammeFormatsSchema),
    related_links: t.Optional(RelatedLinksSchema),
    release_date_group: t.Optional(ReleaseDateGroupSchema),
    synopses: t.Optional(SynopsesSchema),
    title: t.Optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: t.Optional(UriSchema),
    versions_mixin: t.Optional(VersionsMixinSchema),
  },
  { additionalProperties: false },
)

export const ClipOfSchema = PidReferenceSchema

export const CodeSchema = t.String()

export const ForProgrammeSchema = t.Object(
  { href: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const ForProgrammesSchema = t.Object(
  { for_programme: t.Optional(t.Array(ForProgrammeSchema)) },
  { additionalProperties: false },
)

export const ScheduledSchema = t.Object(
  { end: t.Optional(t.Date()), start: t.Optional(t.Date()) },
  { additionalProperties: false },
)

export const UrlKeySchema = t.String()

export const GroupBodySchema = t.Object(
  {
    alternate_images_mixin: t.Optional(AlternateImagesMixinSchema),
    embargoed: EmbargoedSchema,
    for_programmes: t.Optional(ForProgrammesSchema),
    identifiers: t.Optional(IdentifiersSchema),
    ids: t.Optional(IdsSchema),
    images_mixin: t.Optional(ImagesMixinSchema),
    master_brand_link: t.Optional(MasterBrandLinkSchema),
    partner: PidSchema,
    pid: PidSchema,
    related_links: t.Optional(RelatedLinksSchema),
    scheduled: t.Optional(ScheduledSchema),
    synopses: t.Optional(SynopsesSchema),
    title: t.Optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    url_key: t.Optional(UrlKeySchema),
  },
  { additionalProperties: false },
)

export const CollectionSchema = GroupBodySchema

export const CompetitionWarningSchema = t.Boolean()

export const ContextSchema = t.Object(
  {
    cascades_to_descendants: t.Optional(t.Boolean()),
    href: t.Optional(t.String()),
    pid: PidSchema,
    result_type: t.String(),
  },
  { additionalProperties: false },
)

export const ContributorNameSchema = t.Object(
  {
    name: t.Object(
      {
        family: t.Optional(t.String()),
        given: t.Optional(t.String()),
        lang: t.Optional(t.String()),
        name: t.Object(
          {
            family: t.Optional(t.String()),
            given: t.Optional(t.String()),
            lang: t.Optional(t.String()),
            presentation: t.Optional(t.String()),
            title: t.Optional(t.String()),
          },
          { additionalProperties: false },
        ),
        presentation: t.Optional(t.String()),
        title: t.Optional(t.String()),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const ContributorToSchema = t.Object(
  { href: t.String(), result_type: t.String() },
  { additionalProperties: false },
)

export const DisambiguationSchema = t.String()

export const ContributorSchema = t.Object(
  {
    contributor_name: t.Optional(ContributorNameSchema),
    contributor_to: t.Optional(t.Array(ContributorToSchema)),
    disambiguation: t.Optional(DisambiguationSchema),
    href: t.Optional(t.String()),
    identifiers: t.Optional(IdentifiersSchema),
    ids: t.Optional(IdsSchema),
    partner: PidSchema,
    pid: PidSchema,
    type: t.Optional(TypeSchema),
  },
  { additionalProperties: false },
)

export const CreditsTimeSchema = t.Object(
  { squeeze_end: t.Optional(t.Date()), squeeze_start: t.Optional(t.Date()) },
  { additionalProperties: false },
)

export const DatumSchema = t.String()

export const DataSchema = t.Object(
  { datum: t.Optional(DatumSchema) },
  { additionalProperties: false },
)

export const DateRange2Schema = DateRangeSchema

export const DependencyOnSchema = t.Object(
  { filter: t.Optional(t.String()), value: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const DeprecatedSchema = t.Object(
  {
    deprecated_since: t.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' }),
    name: t.String(),
    replaced_by: t.Optional(t.String()),
    replacement_type: t.Optional(t.String()),
    type: t.String(),
  },
  { additionalProperties: false },
)

export const DeprecationsSchema = t.Object(
  { deprecated: t.Optional(t.Array(DeprecatedSchema)) },
  { additionalProperties: false },
)

export const DescriptionSchema = t.String()

export const DimensionsSchema = t.Object(
  {
    height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const EndSchema = t.Date()

export const EndTimeSchema = t.Date()

export const HasGuidanceSchema = t.Boolean()

export const IsStackedSchema = t.Boolean()

export const EpisodeSchema = t.Object(
  {
    advertising_allowed: AdvertisingAllowedSchema,
    alternate_images_mixin: t.Optional(AlternateImagesMixinSchema),
    ancestor_titles: t.Optional(AncestorTitlesSchema),
    ancestors: t.Optional(ReferenceSchema),
    ancestors_titles: t.Optional(AncestorsTitlesSchema),
    availability_mixin: t.Optional(AvailabilityMixinSchema),
    contributions_mixin: t.Optional(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    episode_of: t.Optional(PidReferenceSchema),
    genre_groupings: t.Optional(GenreGroupingsTypeSchema),
    genre_groups: t.Optional(GenreGroupsTypeSchema),
    has_guidance: t.Optional(HasGuidanceSchema),
    identifiers: t.Optional(IdentifiersSchema),
    image_link: t.Optional(ImageLinkSchema),
    images_mixin: t.Optional(ImagesMixinSchema),
    is_embeddable: t.Optional(IsEmbeddableSchema),
    is_stacked: t.Optional(IsStackedSchema),
    items_for: t.Optional(ReferenceSchema),
    master_brand_link: t.Optional(MasterBrandLinkSchema),
    media_type: t.Optional(MediaTypeSchema),
    original_version_duration: t.Optional(OriginalVersionDurationSchema),
    partner: PidSchema,
    pid: PidSchema,
    presentation_title: t.Optional(PresentationTitleSchema),
    previous_next_mixin: t.Optional(PreviousNextMixinSchema),
    programme_formats: t.Optional(ProgrammeFormatsSchema),
    programme_type: t.Optional(ProgrammeTypeSchema),
    related_links: t.Optional(RelatedLinksSchema),
    release_date_group: t.Optional(ReleaseDateGroupSchema),
    synopses: t.Optional(SynopsesSchema),
    title: t.Optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: t.Optional(UriSchema),
    versions_mixin: t.Optional(VersionsMixinSchema),
  },
  { additionalProperties: false },
)

export const EpisodeOfSchema = PidReferenceSchema

export const ErrorNameSchema = t.String()

export const ExprSchema = t.String()

export const FormatStringSchema = t.String()

export const MessageSchema = t.String()

export const RetryableSchema = t.Boolean()

export const XqueryVersionSchema = t.UnionEnum(['1.0-ml', '0.9-ml', '1.0', 'XSLT'], {
  description: 'The XQuery language version.',
  default: undefined,
})

export const ErrorSchema = t.Object(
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
  { additionalProperties: false },
)

export const ErrorsSchema = t.Object(
  { error: t.Optional(ErrorSchema) },
  { additionalProperties: false },
)

export const ReleaseStatusTypeSchema = t.UnionEnum(['alpha', 'beta', 'supported', 'deprecated'], {
  default: undefined,
})

export const OptionSchema = t.Object(
  {
    href: t.Optional(t.String()),
    release_status: t.Optional(ReleaseStatusTypeSchema),
    title: t.String(),
    value: t.String(),
  },
  { additionalProperties: false },
)

export const ProhibitsSchema = t.Object(
  {
    filter: t.Optional(t.Array(t.Object({ name: t.String() }, { additionalProperties: false }))),
    mixin: t.Optional(
      t.Array(
        t.Object(
          {
            filter: t.Optional(
              t.Array(t.Object({ name: t.String() }, { additionalProperties: false })),
            ),
            mixin: t.Optional(
              t.Array(t.Object({ name: t.String() }, { additionalProperties: false })),
            ),
            name: t.String(),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { additionalProperties: false },
)

export const FilterSchema = t.Object(
  {
    default: t.Optional(t.String()),
    depends_on: t.Optional(t.String()),
    deprecated: t.Optional(t.Boolean()),
    deprecated_since: t.Optional(t.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' })),
    guaranteed_until: t.Optional(t.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' })),
    max_value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min_value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    multiple_values: t.Optional(t.Boolean()),
    name: t.String(),
    option: t.Optional(t.Array(OptionSchema)),
    prefer: t.Optional(t.String()),
    prohibits: t.Optional(t.Array(ProhibitsSchema)),
    release_status: t.Optional(ReleaseStatusTypeSchema),
    replaced_by: t.Optional(t.String()),
    required: t.Optional(t.Boolean()),
    title: t.String(),
    type: t.String(),
  },
  { additionalProperties: false },
)

export const UnstableFiltersSchema = t.Object(
  { filter: t.Optional(t.Array(FilterSchema)) },
  { additionalProperties: false },
)

export const FiltersSchema = t.Object(
  {
    filter: t.Optional(t.Array(FilterSchema)),
    unstable_filters: t.Optional(UnstableFiltersSchema),
  },
  { additionalProperties: false },
)

export const MixinSchema = t.Object(
  {
    affected_by: t.Optional(t.Array(AffectedBySchema)),
    dependency_on: t.Optional(t.Array(DependencyOnSchema)),
    depends_on: t.Optional(t.String()),
    deprecated: t.Optional(t.Boolean()),
    deprecated_since: t.Optional(t.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' })),
    guaranteed_until: t.Optional(t.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' })),
    href: t.Optional(t.String()),
    name: t.String(),
    prohibits: t.Optional(t.Array(ProhibitsSchema)),
    release_status: t.Optional(ReleaseStatusTypeSchema),
    replaced_by: t.Optional(t.String()),
    title: t.String(),
  },
  { additionalProperties: false },
)

export const UnstableMixinsSchema = t.Object(
  { mixin: t.Optional(t.Array(MixinSchema)) },
  { additionalProperties: false },
)

export const MixinsSchema = t.Object(
  { mixin: t.Optional(t.Array(MixinSchema)), unstable_mixins: t.Optional(UnstableMixinsSchema) },
  { additionalProperties: false },
)

export const SortDirectionSchema = t.Object(
  { href: t.String(), is_default: t.String(), name: t.String(), value: t.String() },
  { additionalProperties: false },
)

export const SortSchema = t.Object(
  {
    deprecated: t.Optional(t.Boolean()),
    deprecated_since: t.Optional(t.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' })),
    guaranteed_until: t.Optional(t.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' })),
    is_default: t.Optional(t.String()),
    name: t.String(),
    release_status: t.Optional(ReleaseStatusTypeSchema),
    replaced_by: t.Optional(t.String()),
    sort_direction: t.Optional(t.Array(SortDirectionSchema)),
    title: t.String(),
  },
  { additionalProperties: false },
)

export const UnstableSortsSchema = t.Object(
  { sort: t.Optional(t.Array(SortSchema)) },
  { additionalProperties: false },
)

export const SortsSchema = t.Object(
  { sort: t.Optional(t.Array(SortSchema)), unstable_sorts: t.Optional(UnstableSortsSchema) },
  { additionalProperties: false },
)

export const FeedSchema = t.Object(
  {
    deprecations: t.Optional(DeprecationsSchema),
    filters: t.Optional(FiltersSchema),
    href: t.String(),
    mixins: t.Optional(MixinsSchema),
    name: t.String(),
    rel: t.String(),
    release_status: t.Optional(ReleaseStatusTypeSchema),
    sorts: t.Optional(SortsSchema),
    title: t.String(),
  },
  { additionalProperties: false },
)

export const FeedsSchema = t.Object(
  {
    deployment_root: t.Optional(t.String()),
    deprecations: t.Optional(DeprecationsSchema),
    feed: t.Optional(t.Array(FeedSchema)),
  },
  { additionalProperties: false },
)

export const FocusPointSchema = t.Object(
  {
    x: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    y: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const FranchiseSchema = GroupBodySchema

export const FranchisesSchema = ReferenceSchema

export const GallerySchema = GroupBodySchema

export const GenreGroupingsSchema = GenreGroupingsTypeSchema

export const GenreGroupsSchema = GenreGroupsTypeSchema

export const HighlightSchema = ItemSchema

export const SizeSchema = t.Object(
  { units: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const SourceAssetSchema = t.Object(
  {
    dimensions: t.Optional(DimensionsSchema),
    focus_point: t.Optional(FocusPointSchema),
    mime_type: t.Optional(t.String()),
    size: t.Optional(SizeSchema),
    uri: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const ImageSchema = t.Object(
  {
    author: t.Optional(t.String()),
    embargoed: EmbargoedSchema,
    identifiers: t.Optional(IdentifiersSchema),
    partner: PidSchema,
    pid: PidSchema,
    shoot_date: t.Optional(t.Date()),
    source_asset: t.Optional(SourceAssetSchema),
    synopses: t.Optional(SynopsesSchema),
    template_url: t.Optional(t.String()),
    title: t.Optional(TitleSchema),
    type: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const IsConcreteSchema = t.Boolean()

export const IsDownloadableSchema = t.Boolean()

export const IsSignedSchema = t.Boolean()

export const IsStreamableSchema = t.Boolean()

export const ItemOfSchema = ReferenceSchema

export const ItemsForSchema = ReferenceSchema

export const NameSchema = t.String()

export const MasterBrandSchema = t.Object(
  {
    colour: t.Optional(t.String()),
    competition_warning: t.Optional(
      t.Object({ href: t.String(), pid: PidSchema }, { additionalProperties: false }),
    ),
    ident: t.Optional(t.String()),
    identifiers: t.Optional(IdentifiersSchema),
    image_link: t.Optional(ImageLinkSchema),
    images_mixin: t.Optional(ImagesMixinSchema),
    master_brand_date_range: t.Optional(
      t.Object(
        { end: t.Optional(t.Date()), start: t.Optional(t.Date()) },
        { additionalProperties: false },
      ),
    ),
    mid: MidSchema,
    name: t.Optional(NameSchema),
    partner: PidSchema,
    position: t.Optional(PositionSchema),
    synopses: t.Optional(
      t.Object(
        {
          long: t.Optional(LongSchema),
          medium: t.Optional(MediumSchema),
          short: t.Optional(ShortSchema),
        },
        { additionalProperties: false },
      ),
    ),
    title: t.Optional(TitleSchema),
    url_key: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const MediaAvailabilityTimeSchema = DateRangeSchema

export const MusicSchema = ItemSchema

export const NextSchema = t.Object({ href: t.String() }, { additionalProperties: false })

export const PreviousSchema = t.Object({ href: t.String() }, { additionalProperties: false })

export const PaginationSchema = t.Object(
  { next: t.Optional(NextSchema), previous: t.Optional(PreviousSchema) },
  { additionalProperties: false },
)

export const PrioritySchema = t.Integer({ maximum: 9007199254740991 })

export const PromotedBySchema = t.String()

export const PromotedForSchema = t.String()

export const StartTimeSchema = t.Date()

export const UrlSchema = t.String()

export const PromotionSchema = t.Object(
  {
    context: t.Optional(ContextSchema),
    end_time: t.Optional(EndTimeSchema),
    identifiers: t.Optional(IdentifiersSchema),
    partner: PidSchema,
    pid: PidSchema,
    priority: t.Optional(PrioritySchema),
    promoted_by: t.Optional(PromotedBySchema),
    promoted_for: t.Optional(PromotedForSchema),
    promotion_of: t.Optional(PidReferenceSchema),
    related_links: t.Optional(RelatedLinksSchema),
    start_time: t.Optional(StartTimeSchema),
    status: t.Optional(StatusSchema),
    synopses: t.Optional(SynopsesSchema),
    title: t.Optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: t.Optional(UriSchema),
    url: t.Optional(UrlSchema),
  },
  { additionalProperties: false },
)

export const SeriesSchema = t.Object(
  {
    alternate_images_mixin: t.Optional(AlternateImagesMixinSchema),
    ancestor_titles: t.Optional(AncestorTitlesSchema),
    ancestors: t.Optional(ReferenceSchema),
    ancestors_titles: t.Optional(AncestorsTitlesSchema),
    availability_mixin: t.Optional(AvailabilityMixinSchema),
    contributions_mixin: t.Optional(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    expected_child_count: t.Optional(ExpectedChildCountSchema),
    genre_groupings: t.Optional(GenreGroupingsTypeSchema),
    identifiers: t.Optional(IdentifiersSchema),
    image_link: t.Optional(ImageLinkSchema),
    images_mixin: t.Optional(ImagesMixinSchema),
    is_embeddable: t.Optional(IsEmbeddableSchema),
    items_for: t.Optional(ReferenceSchema),
    master_brand_link: t.Optional(MasterBrandLinkSchema),
    partner: PidSchema,
    pid: PidSchema,
    previous_next_mixin: t.Optional(PreviousNextMixinSchema),
    programme_formats: t.Optional(ProgrammeFormatsSchema),
    programme_type: t.Optional(ProgrammeTypeSchema),
    related_links: t.Optional(RelatedLinksSchema),
    release_date_group: t.Optional(ReleaseDateGroupSchema),
    series_of: t.Optional(PidReferenceSchema),
    synopses: t.Optional(SynopsesSchema),
    title: t.Optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: t.Optional(UriSchema),
  },
  { additionalProperties: false },
)

export const RegionSchema = t.String()

export const ServiceSchema = t.Object(
  {
    date_range: t.Optional(DateRangeSchema),
    description: t.Optional(DescriptionSchema),
    identifiers: t.Optional(IdentifiersSchema),
    ids: t.Optional(IdsSchema),
    is_concrete: t.Optional(IsConcreteSchema),
    is_downloadable: t.Optional(IsDownloadableSchema),
    is_streamable: t.Optional(IsStreamableSchema),
    master_brand_link: t.Optional(MasterBrandLinkSchema),
    media_type: t.Optional(MediaTypeSchema),
    name: t.Optional(NameSchema),
    partner: PidSchema,
    region: t.Optional(RegionSchema),
    sid: SidSchema,
    type: t.Optional(TypeSchema),
    updated_time: t.Optional(UpdatedTimeSchema),
  },
  { additionalProperties: false },
)

export const TypesWithIdSchema = t.Object(
  {
    types: t.Object(
      {
        type: t.Array(
          t.Object(
            {
              id: t.Optional(t.String()),
              types: t.Object(
                {
                  type: t.Array(
                    t.Object({ id: t.Optional(t.String()) }, { additionalProperties: false }),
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
  { additionalProperties: false },
)

export const VersionTypesWithIdSchema = t.Object(
  {
    version_types: t.Object(
      {
        version_type: t.Array(
          t.Object(
            {
              id: t.Optional(t.String()),
              version_types: t.Object(
                {
                  version_type: t.Array(
                    t.Object({ id: t.Optional(t.String()) }, { additionalProperties: false }),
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
  { additionalProperties: false },
)

export const WarningSchema = t.Object(
  {
    '#text': t.Optional(t.String()),
    short_description: t.Optional(t.String()),
    warning_code: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const WarningTextSchema = t.Object(
  { '#text': t.Optional(t.String()), length: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const WarningsSchema = t.Object(
  {
    warning: t.Optional(t.Array(WarningSchema)),
    warning_text: t.Optional(t.Array(WarningTextSchema)),
  },
  { additionalProperties: false },
)

export const VersionGroupSchema = t.Object(
  {
    version: t.Object(
      {
        aspect_ratio: t.Optional(t.String()),
        competition_warning: t.Optional(CompetitionWarningSchema),
        duration: t.Optional(
          t.String({
            pattern:
              '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
          }),
        ),
        identifiers: t.Optional(IdentifiersSchema),
        ids: t.Optional(IdsSchema),
        pid: PidSchema,
        types_with_id: t.Optional(TypesWithIdSchema),
        updated_time: UpdatedTimeSchema,
        version: t.Object(
          {
            aspect_ratio: t.Optional(t.String()),
            competition_warning: t.Optional(CompetitionWarningSchema),
            duration: t.Optional(
              t.String({
                pattern:
                  '^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$',
              }),
            ),
            identifiers: t.Optional(IdentifiersSchema),
            ids: t.Optional(IdsSchema),
            pid: PidSchema,
            types_with_id: t.Optional(TypesWithIdSchema),
            updated_time: UpdatedTimeSchema,
            version_of: t.Optional(PidReferenceSchema),
            version_types_with_id: t.Optional(VersionTypesWithIdSchema),
            warnings: t.Optional(WarningsSchema),
          },
          { additionalProperties: false },
        ),
        version_of: t.Optional(PidReferenceSchema),
        version_types_with_id: t.Optional(VersionTypesWithIdSchema),
        warnings: t.Optional(WarningsSchema),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const PublicationRightsSchema = t.Object(
  {
    '#text': t.Optional(t.String()),
    context: t.Optional(t.String()),
    platform: t.Optional(t.String()),
    territory: t.Optional(t.String()),
    transport: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const ScheduledPublicationRightsSchema = t.Object(
  { publication_rights: t.Optional(t.Array(PublicationRightsSchema)) },
  { additionalProperties: false },
)

export const WindowSchema = t.Object(
  {
    accurate_programme_time: t.Optional(DateRangeSchema),
    ancestor_titles: t.Optional(AncestorTitlesSchema),
    ancestors_titles: t.Optional(AncestorsTitlesSchema),
    identifiers: t.Optional(IdentifiersSchema),
    ids: t.Optional(IdsSchema),
    image_link: t.Optional(ImageLinkSchema),
    images_mixin: t.Optional(ImagesMixinSchema),
    media_availability_time: t.Optional(DateRangeSchema),
    partner: PidSchema,
    pid: PidSchema,
    scheduled_publication_rights: t.Optional(ScheduledPublicationRightsSchema),
    scheduled_time: t.Optional(ScheduledTimeSchema),
    service: t.Optional(ServiceReferenceSchema),
    updated_time: t.Optional(UpdatedTimeSchema),
    window_of: t.Optional(t.Array(PidReferenceSchema)),
  },
  { additionalProperties: false },
)

export const ResultsSchema = t.Object(
  {
    availability: t.Optional(AvailabilitySchema),
    brand: t.Optional(BrandSchema),
    broadcast: t.Optional(BroadcastSchema),
    chapter: t.Optional(ItemSchema),
    clip: t.Optional(ClipSchema),
    collection: t.Optional(GroupBodySchema),
    contributor: t.Optional(ContributorSchema),
    episode: t.Optional(EpisodeSchema),
    franchise: t.Optional(GroupBodySchema),
    gallery: t.Optional(GroupBodySchema),
    highlight: t.Optional(ItemSchema),
    image: t.Optional(ImageSchema),
    master_brand: t.Optional(MasterBrandSchema),
    more_than: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    music: t.Optional(ItemSchema),
    other: t.Optional(ItemSchema),
    page: t.Integer({ maximum: 9007199254740991 }),
    page_size: t.Integer({ maximum: 9007199254740991 }),
    promotion: t.Optional(PromotionSchema),
    season: t.Optional(GroupBodySchema),
    series: t.Optional(SeriesSchema),
    service: t.Optional(ServiceSchema),
    speech: t.Optional(ItemSchema),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    version_group: t.Optional(VersionGroupSchema),
    window: t.Optional(WindowSchema),
  },
  { additionalProperties: false },
)

export const NitroSchema = t.Object({
  deprecations: t.Optional(DeprecationsSchema),
  filters: t.Optional(FiltersSchema),
  mixins: t.Optional(MixinsSchema),
  pagination: t.Optional(PaginationSchema),
  results: t.Optional(ResultsSchema),
  sorts: t.Optional(SortsSchema),
})

export const OtherSchema = ItemSchema

export const PartnerSchema = PidSchema

export const PromotionOfSchema = PidReferenceSchema

export const PublishedTimeSchema = BroadcastTimeSchema

export const ScheduleDateSchema = t.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$' })

export const SeasonSchema = GroupBodySchema

export const SeriesOfSchema = PidReferenceSchema

export const SpeechSchema = ItemSchema

export const VersionOfSchema = PidReferenceSchema

export const WindowOfSchema = PidReferenceSchema
