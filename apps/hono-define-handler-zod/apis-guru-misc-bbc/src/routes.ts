import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorModelSchema = z.object({
  fault: z
    .object({
      detail: z.object({ errorcode: z.string().exactOptional() }).exactOptional(),
      faultString: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type ErrorModel = z.infer<typeof ErrorModelSchema>

export const DateRangeSchema = z.strictObject({
  end: z.iso.datetime({ offset: true }).exactOptional(),
  start: z.iso.datetime({ offset: true }).exactOptional(),
})

export type DateRange = z.infer<typeof DateRangeSchema>

export const AccurateProgrammeTimeSchema = DateRangeSchema

export type AccurateProgrammeTime = z.infer<typeof AccurateProgrammeTimeSchema>

export const BroadcastTimeSchema = z.intersection(
  DateRangeSchema,
  z.looseObject({
    duration: z
      .string()
      .regex(
        /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
      )
      .exactOptional(),
  }),
)

export type BroadcastTime = z.infer<typeof BroadcastTimeSchema>

export const AccurateTimeSchema = BroadcastTimeSchema

export type AccurateTime = z.infer<typeof AccurateTimeSchema>

export const ActualStartSchema = z.iso.datetime({ offset: true })

export type ActualStart = z.infer<typeof ActualStartSchema>

export const AdvertisingAllowedSchema = z.string().regex(/[a-z0-9_]+/)

export type AdvertisingAllowed = z.infer<typeof AdvertisingAllowedSchema>

export const AffectedBySchema = z.strictObject({
  filter: z
    .array(
      z.strictObject({
        description: z.string(),
        filter: z
          .array(z.strictObject({ description: z.string(), name: z.string() }))
          .exactOptional(),
        name: z.string(),
      }),
    )
    .exactOptional(),
})

export type AffectedBy = z.infer<typeof AffectedBySchema>

export const AlternateImagesMixinSchema = z.strictObject({
  alternate_images: z.strictObject({
    alternate_image: z
      .array(
        z.strictObject({
          alternate_images: z.strictObject({
            alternate_image: z
              .array(
                z.strictObject({
                  href: z.string().exactOptional(),
                  template_url: z.string(),
                  type: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          }),
          href: z.string().exactOptional(),
          template_url: z.string(),
          type: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export type AlternateImagesMixin = z.infer<typeof AlternateImagesMixinSchema>

export const PidSchema = z.string().regex(/([a-z0-9\.\-]+|.*PID.*)/)

export type Pid = z.infer<typeof PidSchema>

export const TitleSchema = z.string()

export type Title = z.infer<typeof TitleSchema>

export const ContainersTitleSchema = z.string()

export type ContainersTitle = z.infer<typeof ContainersTitleSchema>

export const PresentationTitleSchema = z.string()

export type PresentationTitle = z.infer<typeof PresentationTitleSchema>

export const AncestorTitlesSchema = z.strictObject({
  brand: z.strictObject({ pid: PidSchema, title: TitleSchema.exactOptional() }).exactOptional(),
  episode: z
    .strictObject({
      brand: z.strictObject({ pid: PidSchema, title: TitleSchema.exactOptional() }).exactOptional(),
      containers_title: ContainersTitleSchema.exactOptional(),
      episode: z
        .strictObject({
          containers_title: ContainersTitleSchema.exactOptional(),
          pid: PidSchema,
          presentation_title: PresentationTitleSchema.exactOptional(),
          title: TitleSchema.exactOptional(),
        })
        .exactOptional(),
      pid: PidSchema,
      presentation_title: PresentationTitleSchema.exactOptional(),
      series: z
        .array(z.strictObject({ pid: PidSchema, title: TitleSchema.exactOptional() }))
        .max(5)
        .exactOptional(),
      title: TitleSchema.exactOptional(),
    })
    .exactOptional(),
  series: z
    .array(z.strictObject({ pid: PidSchema, title: TitleSchema.exactOptional() }))
    .max(5)
    .exactOptional(),
})

export type AncestorTitles = z.infer<typeof AncestorTitlesSchema>

export const ReferenceAttributesSchema = z.strictObject({
  href: z.string(),
  result_type: z.string(),
})

export type ReferenceAttributes = z.infer<typeof ReferenceAttributesSchema>

export const ReferenceSchema = z.intersection(
  ReferenceAttributesSchema,
  z.looseObject({
    href_deprecated: z.boolean().exactOptional(),
    result_type_deprecated: z.boolean().exactOptional(),
  }),
)

export type Reference = z.infer<typeof ReferenceSchema>

export const AncestorsSchema = ReferenceSchema

export type Ancestors = z.infer<typeof AncestorsSchema>

export const AncestorsTitlesSchema = z.strictObject({
  brand: z.strictObject({ pid: PidSchema, title: TitleSchema.exactOptional() }).exactOptional(),
  episode: z
    .strictObject({
      brand: z.strictObject({ pid: PidSchema, title: TitleSchema.exactOptional() }).exactOptional(),
      containers_title: ContainersTitleSchema.exactOptional(),
      episode: z
        .strictObject({
          containers_title: ContainersTitleSchema.exactOptional(),
          pid: PidSchema,
          presentation_title: PresentationTitleSchema.exactOptional(),
          title: TitleSchema.exactOptional(),
        })
        .exactOptional(),
      pid: PidSchema,
      presentation_title: PresentationTitleSchema.exactOptional(),
      series: z
        .array(z.strictObject({ pid: PidSchema, title: TitleSchema.exactOptional() }))
        .max(5)
        .exactOptional(),
      title: TitleSchema.exactOptional(),
    })
    .exactOptional(),
  series: z
    .array(z.strictObject({ pid: PidSchema, title: TitleSchema.exactOptional() }))
    .max(5)
    .exactOptional(),
})

export type AncestorsTitles = z.infer<typeof AncestorsTitlesSchema>

export const PidReferenceSchema = z.strictObject({
  href: z.string().exactOptional(),
  pid: PidSchema,
  position: z.int().exactOptional(),
  result_type: z.string(),
})

export type PidReference = z.infer<typeof PidReferenceSchema>

export const MediaProfileGroupSchema = z.strictObject({
  '#text': z.string().exactOptional(),
  context: z.string().exactOptional(),
  pid: PidSchema.exactOptional(),
  platform: z.string().exactOptional(),
  territory: z.string().exactOptional(),
  transport: z.string().exactOptional(),
})

export type MediaProfileGroup = z.infer<typeof MediaProfileGroupSchema>

export const MediaProfileGroupsSchema = z.strictObject({
  media_profile_group: z.array(MediaProfileGroupSchema).exactOptional(),
})

export type MediaProfileGroups = z.infer<typeof MediaProfileGroupsSchema>

export const ServiceReferenceSchema = z.strictObject({
  href: z.string(),
  result_type: z.string(),
  sid: z.string(),
})

export type ServiceReference = z.infer<typeof ServiceReferenceSchema>

export const AvailabilityDebugSchema = z.strictObject({
  availability_of: PidReferenceSchema,
  media_profile_groups: MediaProfileGroupsSchema.exactOptional(),
  service: ServiceReferenceSchema.exactOptional(),
  territory: z.string().exactOptional(),
})

export type AvailabilityDebug = z.infer<typeof AvailabilityDebugSchema>

export const AvailabilityOfSchema = z.strictObject({
  href: z.string(),
  pid: PidSchema,
  result_type: z.string(),
  type: z.string().exactOptional(),
})

export type AvailabilityOf = z.infer<typeof AvailabilityOfSchema>

export const AvailabilityTypeSchema = z.enum(['ondemand', 'simulcast', 'webcast'])

export type AvailabilityType = z.infer<typeof AvailabilityTypeSchema>

export const MediaSetSchema = z.string()

export type MediaSet = z.infer<typeof MediaSetSchema>

export const RevocationStatusSchema = z.string()

export type RevocationStatus = z.infer<typeof RevocationStatusSchema>

export const ScheduledTimeSchema = z.strictObject({
  end: z.iso.datetime({ offset: true }).exactOptional(),
  start: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ScheduledTime = z.infer<typeof ScheduledTimeSchema>

export const StatusSchema = z.string()

export type Status = z.infer<typeof StatusSchema>

export const AvailabilitySchema = z.strictObject({
  accurate_programme_time: DateRangeSchema.exactOptional(),
  actual_start: ActualStartSchema.exactOptional(),
  'availability-debug': AvailabilityDebugSchema.exactOptional(),
  availability_of: z.array(AvailabilityOfSchema).exactOptional(),
  availability_type: AvailabilityTypeSchema,
  media_availability_time: DateRangeSchema.exactOptional(),
  media_set: z.array(MediaSetSchema).exactOptional(),
  revocation_status: RevocationStatusSchema.exactOptional(),
  scheduled_time: ScheduledTimeSchema.exactOptional(),
  status: StatusSchema,
})

export type Availability = z.infer<typeof AvailabilitySchema>

export const AvailabilityMixinSchema = z.strictObject({
  availability: z
    .array(
      z.strictObject({
        status: StatusSchema,
        version_types: z.strictObject({
          version_type: z
            .array(
              z.strictObject({
                end: z.iso.datetime({ offset: true }).exactOptional(),
                id: z.string().exactOptional(),
                start: z.iso.datetime({ offset: true }).exactOptional(),
                version_type: z
                  .array(
                    z.strictObject({
                      availability: z
                        .array(
                          z.strictObject({
                            status: StatusSchema,
                            version_types: z.strictObject({
                              version_type: z
                                .array(
                                  z.strictObject({
                                    end: z.iso.datetime({ offset: true }).exactOptional(),
                                    id: z.string().exactOptional(),
                                    start: z.iso.datetime({ offset: true }).exactOptional(),
                                    version_type: z
                                      .array(
                                        z.strictObject({
                                          end: z.iso.datetime({ offset: true }).exactOptional(),
                                          id: z.string().exactOptional(),
                                          start: z.iso.datetime({ offset: true }).exactOptional(),
                                        }),
                                      )
                                      .min(1),
                                  }),
                                )
                                .min(1),
                            }),
                          }),
                        )
                        .exactOptional(),
                      end: z.iso.datetime({ offset: true }).exactOptional(),
                      id: z.string().exactOptional(),
                      start: z.iso.datetime({ offset: true }).exactOptional(),
                    }),
                  )
                  .min(1),
              }),
            )
            .min(1),
        }),
      }),
    )
    .exactOptional(),
})

export type AvailabilityMixin = z.infer<typeof AvailabilityMixinSchema>

export const AvailableMediaSetsSchema = z.strictObject({
  media_sets: z
    .strictObject({
      media_set: z
        .array(
          z.strictObject({
            '#text': z.string().exactOptional(),
            media_sets: z
              .strictObject({
                media_set: z.array(z.strictObject({ '#text': z.string().exactOptional() })).min(1),
              })
              .exactOptional(),
          }),
        )
        .min(1),
    })
    .exactOptional(),
})

export type AvailableMediaSets = z.infer<typeof AvailableMediaSetsSchema>

export const AvailableVersionsMediaSetsSchema = z.strictObject({
  media_sets: z
    .strictObject({
      media_set: z
        .array(
          z.strictObject({
            actual_start: z.iso.datetime({ offset: true }).exactOptional(),
            name: z.string(),
            territories: z
              .strictObject({
                media_sets: z
                  .strictObject({
                    media_set: z
                      .array(
                        z.strictObject({
                          actual_start: z.iso.datetime({ offset: true }).exactOptional(),
                          name: z.string(),
                          territories: z
                            .strictObject({ territory: z.array(z.string()).exactOptional() })
                            .exactOptional(),
                        }),
                      )
                      .min(1),
                  })
                  .exactOptional(),
                territory: z.array(z.string()).exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .min(1),
    })
    .exactOptional(),
})

export type AvailableVersionsMediaSets = z.infer<typeof AvailableVersionsMediaSetsSchema>

export const AvailableMixinsSchema = z.strictObject({
  availabilities: z.strictObject({
    availabilities: z.strictObject({
      availability: z
        .array(
          z.strictObject({
            accurate_end: z.iso.datetime({ offset: true }).exactOptional(),
            accurate_start: z.iso.datetime({ offset: true }).exactOptional(),
            available_versions_media_sets: AvailableVersionsMediaSetsSchema,
            media_availability_end: z.iso.datetime({ offset: true }).exactOptional(),
            media_availability_start: z.iso.datetime({ offset: true }).exactOptional(),
            payment_type: z.string().exactOptional(),
            scheduled_end: z.iso.datetime({ offset: true }).exactOptional(),
            scheduled_start: z.iso.datetime({ offset: true }).exactOptional(),
            status: z.string().exactOptional(),
            type: z.string().exactOptional(),
          }),
        )
        .min(1),
      type: z.string().exactOptional(),
    }),
    availability: z
      .array(
        z.strictObject({
          accurate_end: z.iso.datetime({ offset: true }).exactOptional(),
          accurate_start: z.iso.datetime({ offset: true }).exactOptional(),
          available_versions_media_sets: AvailableVersionsMediaSetsSchema,
          media_availability_end: z.iso.datetime({ offset: true }).exactOptional(),
          media_availability_start: z.iso.datetime({ offset: true }).exactOptional(),
          payment_type: z.string().exactOptional(),
          scheduled_end: z.iso.datetime({ offset: true }).exactOptional(),
          scheduled_start: z.iso.datetime({ offset: true }).exactOptional(),
          status: z.string().exactOptional(),
          type: z.string().exactOptional(),
        }),
      )
      .min(1),
    type: z.string().exactOptional(),
  }),
})

export type AvailableMixins = z.infer<typeof AvailableMixinsSchema>

export const WarningItemsSchema = z.strictObject({
  warning: z
    .array(
      z.strictObject({
        '#text': z.string().exactOptional(),
        short_description: z.string().exactOptional(),
        warning: z
          .array(
            z.strictObject({
              '#text': z.string().exactOptional(),
              short_description: z.string().exactOptional(),
              warning_code: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        warning_code: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type WarningItems = z.infer<typeof WarningItemsSchema>

export const WarningTextsSchema = z.strictObject({
  warning_text: z
    .array(
      z.strictObject({
        '#text': z.string().exactOptional(),
        length: z.string().exactOptional(),
        warning_text: z
          .array(
            z.strictObject({
              '#text': z.string().exactOptional(),
              length: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type WarningTexts = z.infer<typeof WarningTextsSchema>

export const GuidanceWarningsSchema = z.strictObject({
  warnings: z
    .strictObject({
      warning_items: WarningItemsSchema.exactOptional(),
      warning_texts: WarningTextsSchema.exactOptional(),
      warnings: z
        .strictObject({
          warning_items: WarningItemsSchema.exactOptional(),
          warning_texts: WarningTextsSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GuidanceWarnings = z.infer<typeof GuidanceWarningsSchema>

export const AvailableVersionsElementSchema = z.strictObject({
  version: z
    .array(
      z.strictObject({
        available_mixins: AvailableMixinsSchema.exactOptional(),
        competition_warning: z.boolean().exactOptional(),
        duration: z
          .string()
          .regex(
            /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
          )
          .exactOptional(),
        guidance_warnings: GuidanceWarningsSchema.exactOptional(),
        pid: PidSchema.exactOptional(),
        types: z.array(z.strictObject({ type: z.array(z.string()).exactOptional() })).min(1),
        version: z
          .array(
            z.strictObject({
              available_mixins: AvailableMixinsSchema.exactOptional(),
              competition_warning: z.boolean().exactOptional(),
              duration: z
                .string()
                .regex(
                  /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
                )
                .exactOptional(),
              guidance_warnings: GuidanceWarningsSchema.exactOptional(),
              pid: PidSchema.exactOptional(),
              types: z.array(z.strictObject({ type: z.array(z.string()).exactOptional() })).min(1),
            }),
          )
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type AvailableVersionsElement = z.infer<typeof AvailableVersionsElementSchema>

export const AvailableSimulcastsSchema = z.strictObject({
  available: z.int(),
  available_versions_element: AvailableVersionsElementSchema,
})

export type AvailableSimulcasts = z.infer<typeof AvailableSimulcastsSchema>

export const AvailableVersionsSchema = z.strictObject({
  available: z.int(),
  available_versions_element: AvailableVersionsElementSchema,
})

export type AvailableVersions = z.infer<typeof AvailableVersionsSchema>

export const AvailableWebcastsSchema = z.strictObject({
  available: z.int(),
  available_versions_element: AvailableVersionsElementSchema,
})

export type AvailableWebcasts = z.infer<typeof AvailableWebcastsSchema>

export const ContributionsMixinContributorNameSchema = z.strictObject({
  name: z.strictObject({
    family: z.string().exactOptional(),
    given: z.string().exactOptional(),
    name: z.strictObject({
      family: z.string().exactOptional(),
      given: z.string().exactOptional(),
      presentation: z.string().exactOptional(),
      title: z.string().exactOptional(),
    }),
    presentation: z.string().exactOptional(),
    title: z.string().exactOptional(),
  }),
})

export type ContributionsMixinContributorName = z.infer<
  typeof ContributionsMixinContributorNameSchema
>

export const TypeSchema = z.string()

export type Type = z.infer<typeof TypeSchema>

export const ContributionsMixinContributorSchema = z.strictObject({
  contributor: z.strictObject({
    contributions_mixin_contributor_name: ContributionsMixinContributorNameSchema.exactOptional(),
    contributor: z.strictObject({
      contributions_mixin_contributor_name: ContributionsMixinContributorNameSchema.exactOptional(),
      href: z.string().exactOptional(),
      type: TypeSchema.exactOptional(),
    }),
    href: z.string().exactOptional(),
    type: TypeSchema.exactOptional(),
  }),
})

export type ContributionsMixinContributor = z.infer<typeof ContributionsMixinContributorSchema>

export const ContributionsMixinContributionSchema = z.strictObject({
  contribution: z.strictObject({
    character_name: z.string().exactOptional(),
    contribution: z.strictObject({
      character_name: z.string().exactOptional(),
      contributions_mixin_contributor: ContributionsMixinContributorSchema.exactOptional(),
      credit_role: z
        .strictObject({ '#text': z.string().exactOptional(), id: z.string().exactOptional() })
        .exactOptional(),
    }),
    contributions_mixin_contributor: ContributionsMixinContributorSchema.exactOptional(),
    credit_role: z
      .strictObject({ '#text': z.string().exactOptional(), id: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export type ContributionsMixinContribution = z.infer<typeof ContributionsMixinContributionSchema>

export const ContributionsMixinSchema = z.strictObject({
  contributions: z.strictObject({
    contributions: z.strictObject({
      contributions_mixin_contribution: z
        .array(ContributionsMixinContributionSchema)
        .exactOptional(),
      href: z.string().exactOptional(),
    }),
    contributions_mixin_contribution: z.array(ContributionsMixinContributionSchema).exactOptional(),
    href: z.string().exactOptional(),
  }),
})

export type ContributionsMixin = z.infer<typeof ContributionsMixinSchema>

export const EmbargoedSchema = z.enum(['true', 'false'])

export type Embargoed = z.infer<typeof EmbargoedSchema>

export const ExpectedChildCountSchema = z.int()

export type ExpectedChildCount = z.infer<typeof ExpectedChildCountSchema>

export const GenreSchema = z.strictObject({
  '#text': z.string().exactOptional(),
  id: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type Genre = z.infer<typeof GenreSchema>

export const GenreGroupSchema = z.strictObject({
  genres: z.strictObject({ genre: z.array(GenreSchema).exactOptional() }),
  id: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type GenreGroup = z.infer<typeof GenreGroupSchema>

export const GenreGroupingsTypeSchema = z.strictObject({
  genre_group: z.array(GenreGroupSchema).exactOptional(),
})

export type GenreGroupingsType = z.infer<typeof GenreGroupingsTypeSchema>

export const IdentifierSchema = z.strictObject({
  '#text': z.string().exactOptional(),
  authority: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type Identifier = z.infer<typeof IdentifierSchema>

export const IdentifiersSchema = z.strictObject({ identifier: z.array(IdentifierSchema).min(1) })

export type Identifiers = z.infer<typeof IdentifiersSchema>

export const DeprecationAttributesSchema = z.strictObject({
  deprecated: z.boolean(),
  deprecated_since: z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  replaced_by: z.string(),
})

export type DeprecationAttributes = z.infer<typeof DeprecationAttributesSchema>

export const ImageLinkSchema = z.strictObject({
  image: z.union([
    DeprecationAttributesSchema,
    z.object({
      image: z.strictObject({ pid: PidSchema.exactOptional(), template_url: z.string() }),
      pid: PidSchema.exactOptional(),
      template_url: z.string(),
    }),
  ]),
})

export type ImageLink = z.infer<typeof ImageLinkSchema>

export const ImagesMixinSchema = z.strictObject({
  images: z.strictObject({
    image: z
      .strictObject({
        href: z.string().exactOptional(),
        images: z.strictObject({
          image: z
            .strictObject({
              href: z.string().exactOptional(),
              inherited_from: z
                .strictObject({
                  href: z.string().exactOptional(),
                  result_type: z.string().exactOptional(),
                })
                .exactOptional(),
              template_url: z.string(),
              type: z.string().exactOptional(),
            })
            .exactOptional(),
        }),
        inherited_from: z
          .strictObject({
            href: z.string().exactOptional(),
            result_type: z.string().exactOptional(),
          })
          .exactOptional(),
        template_url: z.string(),
        type: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
})

export type ImagesMixin = z.infer<typeof ImagesMixinSchema>

export const IsEmbeddableSchema = z.boolean()

export type IsEmbeddable = z.infer<typeof IsEmbeddableSchema>

export const MidSchema = z.string()

export type Mid = z.infer<typeof MidSchema>

export const MasterBrandLinkSchema = z.strictObject({
  master_brand: z.strictObject({
    href: z.string(),
    master_brand: z.strictObject({ href: z.string(), mid: MidSchema, result_type: z.string() }),
    mid: MidSchema,
    result_type: z.string(),
  }),
})

export type MasterBrandLink = z.infer<typeof MasterBrandLinkSchema>

export const PreviousNextMixinSchema = z.strictObject({
  previous_next: z.strictObject({
    next: ReferenceSchema.exactOptional(),
    previous: ReferenceSchema.exactOptional(),
    previous_next: z.strictObject({
      next: ReferenceSchema.exactOptional(),
      previous: ReferenceSchema.exactOptional(),
    }),
  }),
})

export type PreviousNextMixin = z.infer<typeof PreviousNextMixinSchema>

export const FormatSchema = z.strictObject({
  '#text': z.string().exactOptional(),
  format_id: z.string().exactOptional(),
})

export type Format = z.infer<typeof FormatSchema>

export const ProgrammeFormatsSchema = z.strictObject({ format: z.array(FormatSchema).min(1) })

export type ProgrammeFormats = z.infer<typeof ProgrammeFormatsSchema>

export const ProgrammeTypeSchema = z.strictObject({ value: z.string() })

export type ProgrammeType = z.infer<typeof ProgrammeTypeSchema>

export const IsExternalSchema = z.boolean()

export type IsExternal = z.infer<typeof IsExternalSchema>

export const PositionSchema = z.int()

export type Position = z.infer<typeof PositionSchema>

export const LongSchema = z.string()

export type Long = z.infer<typeof LongSchema>

export const MediumSchema = z.string()

export type Medium = z.infer<typeof MediumSchema>

export const ShortSchema = z.string()

export type Short = z.infer<typeof ShortSchema>

export const SynopsesSchema = z.strictObject({
  long: LongSchema.exactOptional(),
  medium: MediumSchema.exactOptional(),
  short: ShortSchema.exactOptional(),
})

export type Synopses = z.infer<typeof SynopsesSchema>

export const UriSchema = z.string()

export type Uri = z.infer<typeof UriSchema>

export const RelatedLinkSchema = z.strictObject({
  availability: z
    .strictObject({
      end: z.iso.datetime({ offset: true }).exactOptional(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
    })
    .exactOptional(),
  is_external: IsExternalSchema.exactOptional(),
  pid: PidSchema,
  position: PositionSchema.exactOptional(),
  synopses: SynopsesSchema.exactOptional(),
  title: TitleSchema.exactOptional(),
  type: TypeSchema.exactOptional(),
  uri: UriSchema.exactOptional(),
})

export type RelatedLink = z.infer<typeof RelatedLinkSchema>

export const RelatedLinksSchema = z.strictObject({
  related_link: z.array(RelatedLinkSchema).exactOptional(),
})

export type RelatedLinks = z.infer<typeof RelatedLinksSchema>

export const ReleaseDateGroupSchema = z.strictObject({
  release_date: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)
    .exactOptional(),
  release_year: z
    .string()
    .regex(/[0-9]{4}/)
    .exactOptional(),
  release_year_month: z
    .string()
    .regex(/[0-9]{4}-[0-9]{2}/)
    .exactOptional(),
})

export type ReleaseDateGroup = z.infer<typeof ReleaseDateGroupSchema>

export const UpdatedTimeSchema = z.iso.datetime({ offset: true })

export type UpdatedTime = z.infer<typeof UpdatedTimeSchema>

export const BrandSchema = z.strictObject({
  alternate_images_mixin: AlternateImagesMixinSchema.exactOptional(),
  availability_mixin: AvailabilityMixinSchema.exactOptional(),
  contributions_mixin: ContributionsMixinSchema.exactOptional(),
  embargoed: EmbargoedSchema,
  expected_child_count: ExpectedChildCountSchema.exactOptional(),
  franchises: ReferenceSchema.exactOptional(),
  genre_groupings: GenreGroupingsTypeSchema.exactOptional(),
  identifiers: IdentifiersSchema.exactOptional(),
  image_link: ImageLinkSchema.exactOptional(),
  images_mixin: ImagesMixinSchema.exactOptional(),
  is_embeddable: IsEmbeddableSchema.exactOptional(),
  items_for: ReferenceSchema.exactOptional(),
  master_brand_link: MasterBrandLinkSchema.exactOptional(),
  partner: PidSchema,
  pid: PidSchema,
  previous_next_mixin: PreviousNextMixinSchema.exactOptional(),
  programme_formats: ProgrammeFormatsSchema.exactOptional(),
  programme_type: ProgrammeTypeSchema.exactOptional(),
  related_links: RelatedLinksSchema.exactOptional(),
  release_date_group: ReleaseDateGroupSchema.exactOptional(),
  synopses: SynopsesSchema.exactOptional(),
  title: TitleSchema.exactOptional(),
  updated_time: UpdatedTimeSchema,
  uri: UriSchema.exactOptional(),
})

export type Brand = z.infer<typeof BrandSchema>

export const IdSchema = z.strictObject({
  '#text': z.string().exactOptional(),
  authority: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type Id = z.infer<typeof IdSchema>

export const IdsSchema = z.strictObject({ id: z.array(IdSchema).min(1) })

export type Ids = z.infer<typeof IdsSchema>

export const IsAudioDescribedSchema = z.boolean()

export type IsAudioDescribed = z.infer<typeof IsAudioDescribedSchema>

export const IsBlankedSchema = z.boolean()

export type IsBlanked = z.infer<typeof IsBlankedSchema>

export const IsCriticalSchema = z.boolean()

export type IsCritical = z.infer<typeof IsCriticalSchema>

export const IsRepeatSchema = z.boolean()

export type IsRepeat = z.infer<typeof IsRepeatSchema>

export const IsSimulcastSchema = z.boolean()

export type IsSimulcast = z.infer<typeof IsSimulcastSchema>

export const TxTimeSchema = z.strictObject({
  credits_showing: z.iso.datetime({ offset: true }).exactOptional(),
  end: z.iso.datetime({ offset: true }).exactOptional(),
  start: z.iso.datetime({ offset: true }).exactOptional(),
})

export type TxTime = z.infer<typeof TxTimeSchema>

export const BroadcastSchema = z.strictObject({
  ancestor_titles: AncestorTitlesSchema.exactOptional(),
  ancestors_titles: AncestorsTitlesSchema.exactOptional(),
  broadcast_of: z.array(PidReferenceSchema).exactOptional(),
  identifiers: IdentifiersSchema.exactOptional(),
  ids: IdsSchema.exactOptional(),
  image_link: ImageLinkSchema.exactOptional(),
  images_mixin: ImagesMixinSchema.exactOptional(),
  is_audio_described: IsAudioDescribedSchema.exactOptional(),
  is_blanked: IsBlankedSchema.exactOptional(),
  is_critical: IsCriticalSchema.exactOptional(),
  is_repeat: IsRepeatSchema.exactOptional(),
  is_simulcast: IsSimulcastSchema.exactOptional(),
  partner: PidSchema,
  pid: PidSchema,
  published_time: BroadcastTimeSchema.exactOptional(),
  service: ServiceReferenceSchema.exactOptional(),
  tx_time: TxTimeSchema.exactOptional(),
  updated_time: UpdatedTimeSchema.exactOptional(),
})

export type Broadcast = z.infer<typeof BroadcastSchema>

export const BroadcastOfSchema = PidReferenceSchema

export type BroadcastOf = z.infer<typeof BroadcastOfSchema>

export const SidSchema = z.string().regex(/[a-z0-9A-Z_\.\-]+/)

export type Sid = z.infer<typeof SidSchema>

export const BroadcasterSchema = z.strictObject({
  href: z.string(),
  result_type: z.string(),
  sid: SidSchema,
})

export type Broadcaster = z.infer<typeof BroadcasterSchema>

export const CaptionSchema = z.string()

export type Caption = z.infer<typeof CaptionSchema>

export const CatalogueNumberSchema = z.string().min(1).max(32)

export type CatalogueNumber = z.infer<typeof CatalogueNumberSchema>

export const MusicCodeSchema = z.string().min(1).max(8)

export type MusicCode = z.infer<typeof MusicCodeSchema>

export const OffsetInSchema = z.strictObject({
  href: z.string(),
  offset: z.int().exactOptional(),
  position: z.number().exactOptional(),
  programme: PidSchema,
  version: PidSchema,
})

export type OffsetIn = z.infer<typeof OffsetInSchema>

export const OffsetsSchema = z.strictObject({ offset_in: z.array(OffsetInSchema).exactOptional() })

export type Offsets = z.infer<typeof OffsetsSchema>

export const PlayedInLinksSchema = z.strictObject({
  played_in: z
    .strictObject({
      href: z.string().exactOptional(),
      played_in: z
        .strictObject({ href: z.string().exactOptional(), result_type: z.string().exactOptional() })
        .exactOptional(),
      result_type: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type PlayedInLinks = z.infer<typeof PlayedInLinksSchema>

export const PlayEventSchema = z.strictObject({
  offset: z.int().exactOptional(),
  pid: PidSchema,
  played_in_links: z.array(PlayedInLinksSchema).exactOptional(),
  position: z.number().exactOptional(),
  synopses: SynopsesSchema.exactOptional(),
  title: z.string().exactOptional(),
})

export type PlayEvent = z.infer<typeof PlayEventSchema>

export const PlayEventsSchema = z.strictObject({
  play_event: z.array(PlayEventSchema).exactOptional(),
})

export type PlayEvents = z.infer<typeof PlayEventsSchema>

export const PublisherSchema = z.string().min(1).max(255)

export type Publisher = z.infer<typeof PublisherSchema>

export const RecordLabelSchema = z.string().min(1).max(255)

export type RecordLabel = z.infer<typeof RecordLabelSchema>

export const RecordingDateSchema = z.string().min(4).max(10)

export type RecordingDate = z.infer<typeof RecordingDateSchema>

export const ReleaseTitleSchema = z.string().min(1).max(255)

export type ReleaseTitle = z.infer<typeof ReleaseTitleSchema>

export const SnippetUrlSchema = z.string()

export type SnippetUrl = z.infer<typeof SnippetUrlSchema>

export const SourceMediaSchema = z.string().min(1).max(64)

export type SourceMedia = z.infer<typeof SourceMediaSchema>

export const TrackNumberSchema = z.string().min(1).max(8)

export type TrackNumber = z.infer<typeof TrackNumberSchema>

export const TrackSideSchema = z.string().min(1).max(8)

export type TrackSide = z.infer<typeof TrackSideSchema>

export const ItemSchema = z.strictObject({
  catalogue_number: CatalogueNumberSchema.exactOptional(),
  contributions_mixin: ContributionsMixinSchema.exactOptional(),
  duration: z.float32().exactOptional(),
  identifiers: IdentifiersSchema.exactOptional(),
  ids: IdsSchema.exactOptional(),
  images_mixin: ImagesMixinSchema.exactOptional(),
  item_of: ReferenceSchema.exactOptional(),
  music_code: MusicCodeSchema.exactOptional(),
  offsets: OffsetsSchema.exactOptional(),
  partner: PidSchema,
  pid: PidSchema,
  play_events: PlayEventsSchema.exactOptional(),
  publisher: PublisherSchema.exactOptional(),
  record_label: RecordLabelSchema.exactOptional(),
  recording_date: RecordingDateSchema.exactOptional(),
  release_title: ReleaseTitleSchema.exactOptional(),
  snippet_url: SnippetUrlSchema.exactOptional(),
  source_media: SourceMediaSchema.exactOptional(),
  synopses: SynopsesSchema.exactOptional(),
  title: TitleSchema.exactOptional(),
  track_number: TrackNumberSchema.exactOptional(),
  track_side: TrackSideSchema.exactOptional(),
  type: z.string().exactOptional(),
  updated_time: UpdatedTimeSchema.exactOptional(),
})

export type Item = z.infer<typeof ItemSchema>

export const ChapterSchema = ItemSchema

export type Chapter = z.infer<typeof ChapterSchema>

export const DeprecatedReferenceElementSchema = z.intersection(
  ReferenceAttributesSchema,
  DeprecationAttributesSchema,
)

export type DeprecatedReferenceElement = z.infer<typeof DeprecatedReferenceElementSchema>

export const GenreGroupsTypeSchema = z.intersection(
  DeprecatedReferenceElementSchema,
  z.looseObject({ genre_group: z.array(GenreGroupSchema).exactOptional() }),
)

export type GenreGroupsType = z.infer<typeof GenreGroupsTypeSchema>

export const MediaTypeSchema = z.enum(['Video', 'Audio'])

export type MediaType = z.infer<typeof MediaTypeSchema>

export const OriginalVersionDurationSchema = z.strictObject({
  version: z
    .strictObject({
      duration: z
        .string()
        .regex(
          /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
        )
        .exactOptional(),
      href: z.string(),
      pid: PidSchema,
      version: z
        .strictObject({
          duration: z
            .string()
            .regex(
              /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
            )
            .exactOptional(),
          href: z.string(),
          pid: PidSchema,
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type OriginalVersionDuration = z.infer<typeof OriginalVersionDurationSchema>

export const VersionAvailabilitySchema = z.strictObject({
  availability: z.strictObject({
    availability: z.strictObject({
      availability_end: z.iso.datetime({ offset: true }).exactOptional(),
      availability_start: z.iso.datetime({ offset: true }).exactOptional(),
      available_media_sets: AvailableMediaSetsSchema,
      status: z.string().exactOptional(),
    }),
    availability_end: z.iso.datetime({ offset: true }).exactOptional(),
    availability_start: z.iso.datetime({ offset: true }).exactOptional(),
    available_media_sets: AvailableMediaSetsSchema,
    status: z.string().exactOptional(),
  }),
})

export type VersionAvailability = z.infer<typeof VersionAvailabilitySchema>

export const VersionAvailabilityMixinSchema = z.strictObject({
  version: z
    .array(
      z.strictObject({
        availabilities: z
          .array(
            z.strictObject({ version_availability: z.array(VersionAvailabilitySchema).min(1) }),
          )
          .exactOptional(),
        competition_warning: z.string().exactOptional(),
        duration: z
          .string()
          .regex(
            /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
          )
          .exactOptional(),
        guidance_warnings: GuidanceWarningsSchema.exactOptional(),
        pid: PidSchema.exactOptional(),
        types: z.array(z.strictObject({ type: z.array(z.string()).exactOptional() })).min(1),
        version: z
          .array(
            z.strictObject({
              availabilities: z
                .array(
                  z.strictObject({
                    version_availability: z.array(VersionAvailabilitySchema).min(1),
                  }),
                )
                .exactOptional(),
              competition_warning: z.string().exactOptional(),
              duration: z
                .string()
                .regex(
                  /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
                )
                .exactOptional(),
              guidance_warnings: GuidanceWarningsSchema.exactOptional(),
              pid: PidSchema.exactOptional(),
              types: z.array(z.strictObject({ type: z.array(z.string()).exactOptional() })).min(1),
            }),
          )
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type VersionAvailabilityMixin = z.infer<typeof VersionAvailabilityMixinSchema>

export const VersionsSchema = z.strictObject({
  available: z.int(),
  version_availability_mixin: VersionAvailabilityMixinSchema,
})

export type Versions = z.infer<typeof VersionsSchema>

export const VersionsMixinSchema = z.strictObject({
  available_simulcasts: AvailableSimulcastsSchema.exactOptional(),
  available_versions: AvailableVersionsSchema.exactOptional(),
  available_webcasts: AvailableWebcastsSchema.exactOptional(),
  versions: z.array(VersionsSchema).exactOptional(),
})

export type VersionsMixin = z.infer<typeof VersionsMixinSchema>

export const ClipSchema = z.strictObject({
  advertising_allowed: AdvertisingAllowedSchema,
  alternate_images_mixin: AlternateImagesMixinSchema.exactOptional(),
  ancestor_titles: AncestorTitlesSchema.exactOptional(),
  ancestors: ReferenceSchema.exactOptional(),
  ancestors_titles: AncestorsTitlesSchema.exactOptional(),
  availability_mixin: AvailabilityMixinSchema.exactOptional(),
  caption: CaptionSchema.exactOptional(),
  clip_of: PidReferenceSchema.exactOptional(),
  contributions_mixin: ContributionsMixinSchema.exactOptional(),
  embargoed: EmbargoedSchema,
  genre_groupings: GenreGroupingsTypeSchema.exactOptional(),
  genre_groups: GenreGroupsTypeSchema.exactOptional(),
  identifiers: IdentifiersSchema.exactOptional(),
  image_link: ImageLinkSchema.exactOptional(),
  images_mixin: ImagesMixinSchema.exactOptional(),
  is_embeddable: IsEmbeddableSchema.exactOptional(),
  items_for: ReferenceSchema.exactOptional(),
  master_brand_link: MasterBrandLinkSchema.exactOptional(),
  media_type: MediaTypeSchema.exactOptional(),
  original_version_duration: OriginalVersionDurationSchema.exactOptional(),
  partner: PidSchema,
  pid: PidSchema,
  previous_next_mixin: PreviousNextMixinSchema.exactOptional(),
  programme_formats: ProgrammeFormatsSchema.exactOptional(),
  related_links: RelatedLinksSchema.exactOptional(),
  release_date_group: ReleaseDateGroupSchema.exactOptional(),
  synopses: SynopsesSchema.exactOptional(),
  title: TitleSchema.exactOptional(),
  updated_time: UpdatedTimeSchema,
  uri: UriSchema.exactOptional(),
  versions_mixin: VersionsMixinSchema.exactOptional(),
})

export type Clip = z.infer<typeof ClipSchema>

export const ClipOfSchema = PidReferenceSchema

export type ClipOf = z.infer<typeof ClipOfSchema>

export const CodeSchema = z.string()

export type Code = z.infer<typeof CodeSchema>

export const ForProgrammeSchema = z.strictObject({ href: z.string().exactOptional() })

export type ForProgramme = z.infer<typeof ForProgrammeSchema>

export const ForProgrammesSchema = z.strictObject({
  for_programme: z.array(ForProgrammeSchema).exactOptional(),
})

export type ForProgrammes = z.infer<typeof ForProgrammesSchema>

export const ScheduledSchema = z.strictObject({
  end: z.iso.datetime({ offset: true }).exactOptional(),
  start: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Scheduled = z.infer<typeof ScheduledSchema>

export const UrlKeySchema = z.string()

export type UrlKey = z.infer<typeof UrlKeySchema>

export const GroupBodySchema = z.strictObject({
  alternate_images_mixin: AlternateImagesMixinSchema.exactOptional(),
  embargoed: EmbargoedSchema,
  for_programmes: ForProgrammesSchema.exactOptional(),
  identifiers: IdentifiersSchema.exactOptional(),
  ids: IdsSchema.exactOptional(),
  images_mixin: ImagesMixinSchema.exactOptional(),
  master_brand_link: MasterBrandLinkSchema.exactOptional(),
  partner: PidSchema,
  pid: PidSchema,
  related_links: RelatedLinksSchema.exactOptional(),
  scheduled: ScheduledSchema.exactOptional(),
  synopses: SynopsesSchema.exactOptional(),
  title: TitleSchema.exactOptional(),
  updated_time: UpdatedTimeSchema,
  url_key: UrlKeySchema.exactOptional(),
})

export type GroupBody = z.infer<typeof GroupBodySchema>

export const CollectionSchema = GroupBodySchema

export type Collection = z.infer<typeof CollectionSchema>

export const CompetitionWarningSchema = z.boolean()

export type CompetitionWarning = z.infer<typeof CompetitionWarningSchema>

export const ContextSchema = z.strictObject({
  cascades_to_descendants: z.boolean().exactOptional(),
  href: z.string().exactOptional(),
  pid: PidSchema,
  result_type: z.string(),
})

export type Context = z.infer<typeof ContextSchema>

export const ContributorNameSchema = z.strictObject({
  name: z.strictObject({
    family: z.string().exactOptional(),
    given: z.string().exactOptional(),
    lang: z.string().exactOptional(),
    name: z.strictObject({
      family: z.string().exactOptional(),
      given: z.string().exactOptional(),
      lang: z.string().exactOptional(),
      presentation: z.string().exactOptional(),
      title: z.string().exactOptional(),
    }),
    presentation: z.string().exactOptional(),
    title: z.string().exactOptional(),
  }),
})

export type ContributorName = z.infer<typeof ContributorNameSchema>

export const ContributorToSchema = z.strictObject({ href: z.string(), result_type: z.string() })

export type ContributorTo = z.infer<typeof ContributorToSchema>

export const DisambiguationSchema = z.string()

export type Disambiguation = z.infer<typeof DisambiguationSchema>

export const ContributorSchema = z.strictObject({
  contributor_name: ContributorNameSchema.exactOptional(),
  contributor_to: z.array(ContributorToSchema).exactOptional(),
  disambiguation: DisambiguationSchema.exactOptional(),
  href: z.string().exactOptional(),
  identifiers: IdentifiersSchema.exactOptional(),
  ids: IdsSchema.exactOptional(),
  partner: PidSchema,
  pid: PidSchema,
  type: TypeSchema.exactOptional(),
})

export type Contributor = z.infer<typeof ContributorSchema>

export const CreditsTimeSchema = z.strictObject({
  squeeze_end: z.iso.datetime({ offset: true }).exactOptional(),
  squeeze_start: z.iso.datetime({ offset: true }).exactOptional(),
})

export type CreditsTime = z.infer<typeof CreditsTimeSchema>

export const DatumSchema = z.string()

export type Datum = z.infer<typeof DatumSchema>

export const DataSchema = z.strictObject({ datum: DatumSchema.exactOptional() })

export type Data = z.infer<typeof DataSchema>

export const DateRange2Schema = DateRangeSchema

export type DateRange2 = z.infer<typeof DateRange2Schema>

export const DependencyOnSchema = z.strictObject({
  filter: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type DependencyOn = z.infer<typeof DependencyOnSchema>

export const DeprecatedSchema = z.strictObject({
  deprecated_since: z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  name: z.string(),
  replaced_by: z.string().exactOptional(),
  replacement_type: z.string().exactOptional(),
  type: z.string(),
})

export type Deprecated = z.infer<typeof DeprecatedSchema>

export const DeprecationsSchema = z.strictObject({
  deprecated: z.array(DeprecatedSchema).exactOptional(),
})

export type Deprecations = z.infer<typeof DeprecationsSchema>

export const DescriptionSchema = z.string()

export type Description = z.infer<typeof DescriptionSchema>

export const DimensionsSchema = z.strictObject({
  height: z.int().exactOptional(),
  width: z.int().exactOptional(),
})

export type Dimensions = z.infer<typeof DimensionsSchema>

export const EndSchema = z.iso.datetime({ offset: true })

export type End = z.infer<typeof EndSchema>

export const EndTimeSchema = z.iso.datetime({ offset: true })

export type EndTime = z.infer<typeof EndTimeSchema>

export const HasGuidanceSchema = z.boolean()

export type HasGuidance = z.infer<typeof HasGuidanceSchema>

export const IsStackedSchema = z.boolean()

export type IsStacked = z.infer<typeof IsStackedSchema>

export const EpisodeSchema = z.strictObject({
  advertising_allowed: AdvertisingAllowedSchema,
  alternate_images_mixin: AlternateImagesMixinSchema.exactOptional(),
  ancestor_titles: AncestorTitlesSchema.exactOptional(),
  ancestors: ReferenceSchema.exactOptional(),
  ancestors_titles: AncestorsTitlesSchema.exactOptional(),
  availability_mixin: AvailabilityMixinSchema.exactOptional(),
  contributions_mixin: ContributionsMixinSchema.exactOptional(),
  embargoed: EmbargoedSchema,
  episode_of: PidReferenceSchema.exactOptional(),
  genre_groupings: GenreGroupingsTypeSchema.exactOptional(),
  genre_groups: GenreGroupsTypeSchema.exactOptional(),
  has_guidance: HasGuidanceSchema.exactOptional(),
  identifiers: IdentifiersSchema.exactOptional(),
  image_link: ImageLinkSchema.exactOptional(),
  images_mixin: ImagesMixinSchema.exactOptional(),
  is_embeddable: IsEmbeddableSchema.exactOptional(),
  is_stacked: IsStackedSchema.exactOptional(),
  items_for: ReferenceSchema.exactOptional(),
  master_brand_link: MasterBrandLinkSchema.exactOptional(),
  media_type: MediaTypeSchema.exactOptional(),
  original_version_duration: OriginalVersionDurationSchema.exactOptional(),
  partner: PidSchema,
  pid: PidSchema,
  presentation_title: PresentationTitleSchema.exactOptional(),
  previous_next_mixin: PreviousNextMixinSchema.exactOptional(),
  programme_formats: ProgrammeFormatsSchema.exactOptional(),
  programme_type: ProgrammeTypeSchema.exactOptional(),
  related_links: RelatedLinksSchema.exactOptional(),
  release_date_group: ReleaseDateGroupSchema.exactOptional(),
  synopses: SynopsesSchema.exactOptional(),
  title: TitleSchema.exactOptional(),
  updated_time: UpdatedTimeSchema,
  uri: UriSchema.exactOptional(),
  versions_mixin: VersionsMixinSchema.exactOptional(),
})

export type Episode = z.infer<typeof EpisodeSchema>

export const EpisodeOfSchema = PidReferenceSchema

export type EpisodeOf = z.infer<typeof EpisodeOfSchema>

export const ErrorNameSchema = z.string()

export type ErrorName = z.infer<typeof ErrorNameSchema>

export const ExprSchema = z.string()

export type Expr = z.infer<typeof ExprSchema>

export const FormatStringSchema = z.string()

export type FormatString = z.infer<typeof FormatStringSchema>

export const MessageSchema = z.string()

export type Message = z.infer<typeof MessageSchema>

export const RetryableSchema = z.boolean()

export type Retryable = z.infer<typeof RetryableSchema>

export const XqueryVersionSchema = z
  .enum(['1.0-ml', '0.9-ml', '1.0', 'XSLT'])
  .meta({ description: 'The XQuery language version.' })

export type XqueryVersion = z.infer<typeof XqueryVersionSchema>

export const ErrorSchema = z.strictObject({
  code: CodeSchema,
  data: DataSchema,
  'error-name': ErrorNameSchema,
  expr: ExprSchema,
  'format-string': FormatStringSchema,
  message: MessageSchema,
  retryable: RetryableSchema,
  'xquery-version': XqueryVersionSchema,
})

export type Error = z.infer<typeof ErrorSchema>

export const ErrorsSchema = z.strictObject({ error: ErrorSchema.exactOptional() })

export type Errors = z.infer<typeof ErrorsSchema>

export const ReleaseStatusTypeSchema = z.enum(['alpha', 'beta', 'supported', 'deprecated'])

export type ReleaseStatusType = z.infer<typeof ReleaseStatusTypeSchema>

export const OptionSchema = z.strictObject({
  href: z.string().exactOptional(),
  release_status: ReleaseStatusTypeSchema.exactOptional(),
  title: z.string(),
  value: z.string(),
})

export type Option = z.infer<typeof OptionSchema>

export const ProhibitsSchema = z.strictObject({
  filter: z.array(z.strictObject({ name: z.string() })).exactOptional(),
  mixin: z
    .array(
      z.strictObject({
        filter: z.array(z.strictObject({ name: z.string() })).exactOptional(),
        mixin: z.array(z.strictObject({ name: z.string() })).exactOptional(),
        name: z.string(),
      }),
    )
    .exactOptional(),
})

export type Prohibits = z.infer<typeof ProhibitsSchema>

export const FilterSchema = z.strictObject({
  default: z.string().exactOptional(),
  depends_on: z.string().exactOptional(),
  deprecated: z.boolean().exactOptional(),
  deprecated_since: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)
    .exactOptional(),
  guaranteed_until: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)
    .exactOptional(),
  max_value: z.int().exactOptional(),
  min_value: z.int().exactOptional(),
  multiple_values: z.boolean().exactOptional(),
  name: z.string(),
  option: z.array(OptionSchema).exactOptional(),
  prefer: z.string().exactOptional(),
  prohibits: z.array(ProhibitsSchema).exactOptional(),
  release_status: ReleaseStatusTypeSchema.exactOptional(),
  replaced_by: z.string().exactOptional(),
  required: z.boolean().exactOptional(),
  title: z.string(),
  type: z.string(),
})

export type Filter = z.infer<typeof FilterSchema>

export const UnstableFiltersSchema = z.strictObject({
  filter: z.array(FilterSchema).exactOptional(),
})

export type UnstableFilters = z.infer<typeof UnstableFiltersSchema>

export const FiltersSchema = z.strictObject({
  filter: z.array(FilterSchema).exactOptional(),
  unstable_filters: UnstableFiltersSchema.exactOptional(),
})

export type Filters = z.infer<typeof FiltersSchema>

export const MixinSchema = z.strictObject({
  affected_by: z.array(AffectedBySchema).exactOptional(),
  dependency_on: z.array(DependencyOnSchema).exactOptional(),
  depends_on: z.string().exactOptional(),
  deprecated: z.boolean().exactOptional(),
  deprecated_since: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)
    .exactOptional(),
  guaranteed_until: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)
    .exactOptional(),
  href: z.string().exactOptional(),
  name: z.string(),
  prohibits: z.array(ProhibitsSchema).exactOptional(),
  release_status: ReleaseStatusTypeSchema.exactOptional(),
  replaced_by: z.string().exactOptional(),
  title: z.string(),
})

export type Mixin = z.infer<typeof MixinSchema>

export const UnstableMixinsSchema = z.strictObject({ mixin: z.array(MixinSchema).exactOptional() })

export type UnstableMixins = z.infer<typeof UnstableMixinsSchema>

export const MixinsSchema = z.strictObject({
  mixin: z.array(MixinSchema).exactOptional(),
  unstable_mixins: UnstableMixinsSchema.exactOptional(),
})

export type Mixins = z.infer<typeof MixinsSchema>

export const SortDirectionSchema = z.strictObject({
  href: z.string(),
  is_default: z.string(),
  name: z.string(),
  value: z.string(),
})

export type SortDirection = z.infer<typeof SortDirectionSchema>

export const SortSchema = z.strictObject({
  deprecated: z.boolean().exactOptional(),
  deprecated_since: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)
    .exactOptional(),
  guaranteed_until: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)
    .exactOptional(),
  is_default: z.string().exactOptional(),
  name: z.string(),
  release_status: ReleaseStatusTypeSchema.exactOptional(),
  replaced_by: z.string().exactOptional(),
  sort_direction: z.array(SortDirectionSchema).exactOptional(),
  title: z.string(),
})

export type Sort = z.infer<typeof SortSchema>

export const UnstableSortsSchema = z.strictObject({ sort: z.array(SortSchema).exactOptional() })

export type UnstableSorts = z.infer<typeof UnstableSortsSchema>

export const SortsSchema = z.strictObject({
  sort: z.array(SortSchema).exactOptional(),
  unstable_sorts: UnstableSortsSchema.exactOptional(),
})

export type Sorts = z.infer<typeof SortsSchema>

export const FeedSchema = z.strictObject({
  deprecations: DeprecationsSchema.exactOptional(),
  filters: FiltersSchema.exactOptional(),
  href: z.string(),
  mixins: MixinsSchema.exactOptional(),
  name: z.string(),
  rel: z.string(),
  release_status: ReleaseStatusTypeSchema.exactOptional(),
  sorts: SortsSchema.exactOptional(),
  title: z.string(),
})

export type Feed = z.infer<typeof FeedSchema>

export const FeedsSchema = z.strictObject({
  deployment_root: z.string().exactOptional(),
  deprecations: DeprecationsSchema.exactOptional(),
  feed: z.array(FeedSchema).exactOptional(),
})

export type Feeds = z.infer<typeof FeedsSchema>

export const FocusPointSchema = z.strictObject({
  x: z.int().exactOptional(),
  y: z.int().exactOptional(),
})

export type FocusPoint = z.infer<typeof FocusPointSchema>

export const FranchiseSchema = GroupBodySchema

export type Franchise = z.infer<typeof FranchiseSchema>

export const FranchisesSchema = ReferenceSchema

export type Franchises = z.infer<typeof FranchisesSchema>

export const GallerySchema = GroupBodySchema

export type Gallery = z.infer<typeof GallerySchema>

export const GenreGroupingsSchema = GenreGroupingsTypeSchema

export type GenreGroupings = z.infer<typeof GenreGroupingsSchema>

export const GenreGroupsSchema = GenreGroupsTypeSchema

export type GenreGroups = z.infer<typeof GenreGroupsSchema>

export const HighlightSchema = ItemSchema

export type Highlight = z.infer<typeof HighlightSchema>

export const SizeSchema = z.strictObject({ units: z.string().exactOptional() })

export type Size = z.infer<typeof SizeSchema>

export const SourceAssetSchema = z.strictObject({
  dimensions: DimensionsSchema.exactOptional(),
  focus_point: FocusPointSchema.exactOptional(),
  mime_type: z.string().exactOptional(),
  size: SizeSchema.exactOptional(),
  uri: z.string().exactOptional(),
})

export type SourceAsset = z.infer<typeof SourceAssetSchema>

export const ImageSchema = z.strictObject({
  author: z.string().exactOptional(),
  embargoed: EmbargoedSchema,
  identifiers: IdentifiersSchema.exactOptional(),
  partner: PidSchema,
  pid: PidSchema,
  shoot_date: z.iso.datetime({ offset: true }).exactOptional(),
  source_asset: SourceAssetSchema.exactOptional(),
  synopses: SynopsesSchema.exactOptional(),
  template_url: z.string().exactOptional(),
  title: TitleSchema.exactOptional(),
  type: z.string().exactOptional(),
})

export type Image = z.infer<typeof ImageSchema>

export const IsConcreteSchema = z.boolean()

export type IsConcrete = z.infer<typeof IsConcreteSchema>

export const IsDownloadableSchema = z.boolean()

export type IsDownloadable = z.infer<typeof IsDownloadableSchema>

export const IsSignedSchema = z.boolean()

export type IsSigned = z.infer<typeof IsSignedSchema>

export const IsStreamableSchema = z.boolean()

export type IsStreamable = z.infer<typeof IsStreamableSchema>

export const ItemOfSchema = ReferenceSchema

export type ItemOf = z.infer<typeof ItemOfSchema>

export const ItemsForSchema = ReferenceSchema

export type ItemsFor = z.infer<typeof ItemsForSchema>

export const NameSchema = z.string()

export type Name = z.infer<typeof NameSchema>

export const MasterBrandSchema = z.strictObject({
  colour: z.string().exactOptional(),
  competition_warning: z.strictObject({ href: z.string(), pid: PidSchema }).exactOptional(),
  ident: z.string().exactOptional(),
  identifiers: IdentifiersSchema.exactOptional(),
  image_link: ImageLinkSchema.exactOptional(),
  images_mixin: ImagesMixinSchema.exactOptional(),
  master_brand_date_range: z
    .strictObject({
      end: z.iso.datetime({ offset: true }).exactOptional(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
    })
    .exactOptional(),
  mid: MidSchema,
  name: NameSchema.exactOptional(),
  partner: PidSchema,
  position: PositionSchema.exactOptional(),
  synopses: z
    .strictObject({
      long: LongSchema.exactOptional(),
      medium: MediumSchema.exactOptional(),
      short: ShortSchema.exactOptional(),
    })
    .exactOptional(),
  title: TitleSchema.exactOptional(),
  url_key: z.string().exactOptional(),
})

export type MasterBrand = z.infer<typeof MasterBrandSchema>

export const MediaAvailabilityTimeSchema = DateRangeSchema

export type MediaAvailabilityTime = z.infer<typeof MediaAvailabilityTimeSchema>

export const MusicSchema = ItemSchema

export type Music = z.infer<typeof MusicSchema>

export const NextSchema = z.strictObject({ href: z.string() })

export type Next = z.infer<typeof NextSchema>

export const PreviousSchema = z.strictObject({ href: z.string() })

export type Previous = z.infer<typeof PreviousSchema>

export const PaginationSchema = z.strictObject({
  next: NextSchema.exactOptional(),
  previous: PreviousSchema.exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const PrioritySchema = z.int()

export type Priority = z.infer<typeof PrioritySchema>

export const PromotedBySchema = z.string()

export type PromotedBy = z.infer<typeof PromotedBySchema>

export const PromotedForSchema = z.string()

export type PromotedFor = z.infer<typeof PromotedForSchema>

export const StartTimeSchema = z.iso.datetime({ offset: true })

export type StartTime = z.infer<typeof StartTimeSchema>

export const UrlSchema = z.string()

export type Url = z.infer<typeof UrlSchema>

export const PromotionSchema = z.strictObject({
  context: ContextSchema.exactOptional(),
  end_time: EndTimeSchema.exactOptional(),
  identifiers: IdentifiersSchema.exactOptional(),
  partner: PidSchema,
  pid: PidSchema,
  priority: PrioritySchema.exactOptional(),
  promoted_by: PromotedBySchema.exactOptional(),
  promoted_for: PromotedForSchema.exactOptional(),
  promotion_of: PidReferenceSchema.exactOptional(),
  related_links: RelatedLinksSchema.exactOptional(),
  start_time: StartTimeSchema.exactOptional(),
  status: StatusSchema.exactOptional(),
  synopses: SynopsesSchema.exactOptional(),
  title: TitleSchema.exactOptional(),
  updated_time: UpdatedTimeSchema,
  uri: UriSchema.exactOptional(),
  url: UrlSchema.exactOptional(),
})

export type Promotion = z.infer<typeof PromotionSchema>

export const SeriesSchema = z.strictObject({
  alternate_images_mixin: AlternateImagesMixinSchema.exactOptional(),
  ancestor_titles: AncestorTitlesSchema.exactOptional(),
  ancestors: ReferenceSchema.exactOptional(),
  ancestors_titles: AncestorsTitlesSchema.exactOptional(),
  availability_mixin: AvailabilityMixinSchema.exactOptional(),
  contributions_mixin: ContributionsMixinSchema.exactOptional(),
  embargoed: EmbargoedSchema,
  expected_child_count: ExpectedChildCountSchema.exactOptional(),
  genre_groupings: GenreGroupingsTypeSchema.exactOptional(),
  identifiers: IdentifiersSchema.exactOptional(),
  image_link: ImageLinkSchema.exactOptional(),
  images_mixin: ImagesMixinSchema.exactOptional(),
  is_embeddable: IsEmbeddableSchema.exactOptional(),
  items_for: ReferenceSchema.exactOptional(),
  master_brand_link: MasterBrandLinkSchema.exactOptional(),
  partner: PidSchema,
  pid: PidSchema,
  previous_next_mixin: PreviousNextMixinSchema.exactOptional(),
  programme_formats: ProgrammeFormatsSchema.exactOptional(),
  programme_type: ProgrammeTypeSchema.exactOptional(),
  related_links: RelatedLinksSchema.exactOptional(),
  release_date_group: ReleaseDateGroupSchema.exactOptional(),
  series_of: PidReferenceSchema.exactOptional(),
  synopses: SynopsesSchema.exactOptional(),
  title: TitleSchema.exactOptional(),
  updated_time: UpdatedTimeSchema,
  uri: UriSchema.exactOptional(),
})

export type Series = z.infer<typeof SeriesSchema>

export const RegionSchema = z.string()

export type Region = z.infer<typeof RegionSchema>

export const ServiceSchema = z.strictObject({
  date_range: DateRangeSchema.exactOptional(),
  description: DescriptionSchema.exactOptional(),
  identifiers: IdentifiersSchema.exactOptional(),
  ids: IdsSchema.exactOptional(),
  is_concrete: IsConcreteSchema.exactOptional(),
  is_downloadable: IsDownloadableSchema.exactOptional(),
  is_streamable: IsStreamableSchema.exactOptional(),
  master_brand_link: MasterBrandLinkSchema.exactOptional(),
  media_type: MediaTypeSchema.exactOptional(),
  name: NameSchema.exactOptional(),
  partner: PidSchema,
  region: RegionSchema.exactOptional(),
  sid: SidSchema,
  type: TypeSchema.exactOptional(),
  updated_time: UpdatedTimeSchema.exactOptional(),
})

export type Service = z.infer<typeof ServiceSchema>

export const TypesWithIdSchema = z.strictObject({
  types: z.strictObject({
    type: z
      .array(
        z.strictObject({
          id: z.string().exactOptional(),
          types: z.strictObject({
            type: z.array(z.strictObject({ id: z.string().exactOptional() })).min(1),
          }),
        }),
      )
      .min(1),
  }),
})

export type TypesWithId = z.infer<typeof TypesWithIdSchema>

export const VersionTypesWithIdSchema = z.strictObject({
  version_types: z.strictObject({
    version_type: z
      .array(
        z.strictObject({
          id: z.string().exactOptional(),
          version_types: z.strictObject({
            version_type: z.array(z.strictObject({ id: z.string().exactOptional() })).min(1),
          }),
        }),
      )
      .min(1),
  }),
})

export type VersionTypesWithId = z.infer<typeof VersionTypesWithIdSchema>

export const WarningSchema = z.strictObject({
  '#text': z.string().exactOptional(),
  short_description: z.string().exactOptional(),
  warning_code: z.string().exactOptional(),
})

export type Warning = z.infer<typeof WarningSchema>

export const WarningTextSchema = z.strictObject({
  '#text': z.string().exactOptional(),
  length: z.string().exactOptional(),
})

export type WarningText = z.infer<typeof WarningTextSchema>

export const WarningsSchema = z.strictObject({
  warning: z.array(WarningSchema).exactOptional(),
  warning_text: z.array(WarningTextSchema).exactOptional(),
})

export type Warnings = z.infer<typeof WarningsSchema>

export const VersionGroupSchema = z.strictObject({
  version: z.strictObject({
    aspect_ratio: z.string().exactOptional(),
    competition_warning: CompetitionWarningSchema.exactOptional(),
    duration: z
      .string()
      .regex(
        /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
      )
      .exactOptional(),
    identifiers: IdentifiersSchema.exactOptional(),
    ids: IdsSchema.exactOptional(),
    pid: PidSchema,
    types_with_id: TypesWithIdSchema.exactOptional(),
    updated_time: UpdatedTimeSchema,
    version: z.strictObject({
      aspect_ratio: z.string().exactOptional(),
      competition_warning: CompetitionWarningSchema.exactOptional(),
      duration: z
        .string()
        .regex(
          /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
        )
        .exactOptional(),
      identifiers: IdentifiersSchema.exactOptional(),
      ids: IdsSchema.exactOptional(),
      pid: PidSchema,
      types_with_id: TypesWithIdSchema.exactOptional(),
      updated_time: UpdatedTimeSchema,
      version_of: PidReferenceSchema.exactOptional(),
      version_types_with_id: VersionTypesWithIdSchema.exactOptional(),
      warnings: WarningsSchema.exactOptional(),
    }),
    version_of: PidReferenceSchema.exactOptional(),
    version_types_with_id: VersionTypesWithIdSchema.exactOptional(),
    warnings: WarningsSchema.exactOptional(),
  }),
})

export type VersionGroup = z.infer<typeof VersionGroupSchema>

export const PublicationRightsSchema = z.strictObject({
  '#text': z.string().exactOptional(),
  context: z.string().exactOptional(),
  platform: z.string().exactOptional(),
  territory: z.string().exactOptional(),
  transport: z.string().exactOptional(),
})

export type PublicationRights = z.infer<typeof PublicationRightsSchema>

export const ScheduledPublicationRightsSchema = z.strictObject({
  publication_rights: z.array(PublicationRightsSchema).exactOptional(),
})

export type ScheduledPublicationRights = z.infer<typeof ScheduledPublicationRightsSchema>

export const WindowSchema = z.strictObject({
  accurate_programme_time: DateRangeSchema.exactOptional(),
  ancestor_titles: AncestorTitlesSchema.exactOptional(),
  ancestors_titles: AncestorsTitlesSchema.exactOptional(),
  identifiers: IdentifiersSchema.exactOptional(),
  ids: IdsSchema.exactOptional(),
  image_link: ImageLinkSchema.exactOptional(),
  images_mixin: ImagesMixinSchema.exactOptional(),
  media_availability_time: DateRangeSchema.exactOptional(),
  partner: PidSchema,
  pid: PidSchema,
  scheduled_publication_rights: ScheduledPublicationRightsSchema.exactOptional(),
  scheduled_time: ScheduledTimeSchema.exactOptional(),
  service: ServiceReferenceSchema.exactOptional(),
  updated_time: UpdatedTimeSchema.exactOptional(),
  window_of: z.array(PidReferenceSchema).exactOptional(),
})

export type Window = z.infer<typeof WindowSchema>

export const ResultsSchema = z.strictObject({
  availability: AvailabilitySchema.exactOptional(),
  brand: BrandSchema.exactOptional(),
  broadcast: BroadcastSchema.exactOptional(),
  chapter: ItemSchema.exactOptional(),
  clip: ClipSchema.exactOptional(),
  collection: GroupBodySchema.exactOptional(),
  contributor: ContributorSchema.exactOptional(),
  episode: EpisodeSchema.exactOptional(),
  franchise: GroupBodySchema.exactOptional(),
  gallery: GroupBodySchema.exactOptional(),
  highlight: ItemSchema.exactOptional(),
  image: ImageSchema.exactOptional(),
  master_brand: MasterBrandSchema.exactOptional(),
  more_than: z.int().exactOptional(),
  music: ItemSchema.exactOptional(),
  other: ItemSchema.exactOptional(),
  page: z.int(),
  page_size: z.int(),
  promotion: PromotionSchema.exactOptional(),
  season: GroupBodySchema.exactOptional(),
  series: SeriesSchema.exactOptional(),
  service: ServiceSchema.exactOptional(),
  speech: ItemSchema.exactOptional(),
  total: z.int().exactOptional(),
  version_group: VersionGroupSchema.exactOptional(),
  window: WindowSchema.exactOptional(),
})

export type Results = z.infer<typeof ResultsSchema>

export const NitroSchema = z.looseObject({
  deprecations: DeprecationsSchema.exactOptional(),
  filters: FiltersSchema.exactOptional(),
  mixins: MixinsSchema.exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  results: ResultsSchema.exactOptional(),
  sorts: SortsSchema.exactOptional(),
})

export type Nitro = z.infer<typeof NitroSchema>

export const OtherSchema = ItemSchema

export type Other = z.infer<typeof OtherSchema>

export const PartnerSchema = PidSchema

export type Partner = z.infer<typeof PartnerSchema>

export const PromotionOfSchema = PidReferenceSchema

export type PromotionOf = z.infer<typeof PromotionOfSchema>

export const PublishedTimeSchema = BroadcastTimeSchema

export type PublishedTime = z.infer<typeof PublishedTimeSchema>

export const ScheduleDateSchema = z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)

export type ScheduleDate = z.infer<typeof ScheduleDateSchema>

export const SeasonSchema = GroupBodySchema

export type Season = z.infer<typeof SeasonSchema>

export const SeriesOfSchema = PidReferenceSchema

export type SeriesOf = z.infer<typeof SeriesOfSchema>

export const SpeechSchema = ItemSchema

export type Speech = z.infer<typeof SpeechSchema>

export const VersionOfSchema = PidReferenceSchema

export type VersionOf = z.infer<typeof VersionOfSchema>

export const WindowOfSchema = PidReferenceSchema

export type WindowOf = z.infer<typeof WindowOfSchema>

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const getHandler = defineHandler({})

export const getAvailabilitiesHandler = defineHandler({
  query: z.object({
    sort: z.literal('scheduled_start').exactOptional(),
    sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
    availability: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('available')),
      )
      .exactOptional(),
    descendants_of: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    media_set: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(300),
      )
      .default(10)
      .exactOptional(),
    territory: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['uk', 'nonuk', 'world'])),
      )
      .exactOptional(),
    debug: z.stringbool().exactOptional(),
  }),
  response: NitroSchema,
})

export const getBroadcastsHandler = defineHandler({
  query: z.object({
    sort: z.literal('start_date').exactOptional(),
    sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
    mixin: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('titles')),
      )
      .exactOptional(),
    authority: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    descendants_of: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    end_from: z.iso.datetime({ offset: true }).exactOptional(),
    end_to: z.iso.datetime({ offset: true }).exactOptional(),
    format: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    genre: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    item: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(300),
      )
      .default(10)
      .exactOptional(),
    people: z.string().exactOptional(),
    pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    schedule_day: z.iso.date().exactOptional(),
    schedule_day_from: z.iso.date().exactOptional(),
    schedule_day_to: z.iso.date().exactOptional(),
    service_master_brand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    start_from: z.iso.datetime({ offset: true }).exactOptional(),
    start_to: z.iso.datetime({ offset: true }).exactOptional(),
    version: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
  }),
  response: NitroSchema,
})

export const getGroupsHandler = defineHandler({
  query: z.object({
    sort: z.literal('pid').exactOptional(),
    sort_direction: z.literal('descending').exactOptional(),
    mixin: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['alternate_images', 'group_for', 'images', 'related_links'])),
      )
      .exactOptional(),
    for_descendants_of: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8)
      .exactOptional(),
    for_programme: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8)
      .exactOptional(),
    group: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8)
      .exactOptional(),
    group_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['collection', 'franchise', 'gallery', 'season'])),
      )
      .exactOptional(),
    member: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(300),
      )
      .default(10)
      .exactOptional(),
    partner_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    partner_pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8)
            .default('s0000001'),
        ),
      )
      .exactOptional(),
    pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    embargoed: z.enum(['include', 'exclude', 'only']).exactOptional(),
  }),
  response: NitroSchema,
})

export const getImagesHandler = defineHandler({
  query: z.object({
    sort: z.enum(['group_position', 'pid']).exactOptional(),
    sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
    group: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8)
      .exactOptional(),
    image_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['standard', 'podcast', 'store', 'portrait', 'letterbox'])),
      )
      .exactOptional(),
    is_alternate_image_for: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8)
      .exactOptional(),
    is_image_for: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(300),
      )
      .default(10)
      .exactOptional(),
    partner_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    partner_pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8)
            .default('s0000001'),
        ),
      )
      .exactOptional(),
    pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    embargoed: z.enum(['include', 'exclude', 'only']).exactOptional(),
  }),
  response: NitroSchema,
})

export const getItemsHandler = defineHandler({
  query: z.object({
    sort: z.literal('pid').exactOptional(),
    sort_direction: z.literal('descending').exactOptional(),
    mixin: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['contributions', 'images', 'offset', 'play_event'])),
      )
      .exactOptional(),
    authority: z.string().exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    id_type: z.string().exactOptional(),
    item_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['chapter', 'highlight', 'music', 'speech', 'other'])),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(300),
      )
      .default(10)
      .exactOptional(),
    partner_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    partner_pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8)
            .default('s0000001'),
        ),
      )
      .exactOptional(),
    people: z.string().exactOptional(),
    pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    programme: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8)
      .exactOptional(),
    q: z.string().exactOptional(),
    segment_event: z.string().exactOptional(),
  }),
  response: NitroSchema,
})

export const getMasterBrandsHandler = defineHandler({
  query: z.object({
    sort: z.literal('mid').exactOptional(),
    sort_direction: z.literal('ascending').exactOptional(),
    mixin: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('images')),
      )
      .exactOptional(),
    mid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(300),
      )
      .default(10)
      .exactOptional(),
    partner_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    partner_pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8)
            .default('s0000001'),
        ),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: NitroSchema,
})

export const getPeopleHandler = defineHandler({
  query: z.object({
    authority: z.string().exactOptional(),
    has_external_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['true', 'false'])),
      )
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    id_type: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(300),
      )
      .default(10)
      .exactOptional(),
    partner_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    partner_pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8)
            .default('s0000001'),
        ),
      )
      .exactOptional(),
    pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    programme: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: NitroSchema,
})

export const getPipsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(300),
      )
      .default(10)
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: NitroSchema,
})

export const getProgrammeDetailsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(300),
      )
      .default(10)
      .exactOptional(),
    partner_pid: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8)
      .exactOptional(),
    pid: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8)
      .exactOptional(),
  }),
  response: NitroSchema,
})

export const getProgrammesHandler = defineHandler({
  query: z.object({
    sort: z
      .enum([
        'group_position',
        'pid',
        'position',
        'promotion',
        'release_date',
        'relevance',
        'scheduled_start',
        'strict_title',
        'title',
        'tree',
      ])
      .exactOptional(),
    sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
    mixin: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'alternate_images',
            'ancestor_titles',
            'availability',
            'available_simulcasts',
            'available_versions',
            'available_webcasts',
            'contributions',
            'duration',
            'genre_groupings',
            'genre_groups',
            'images',
            'is_embeddable',
            'previous_next',
            'programme_type',
            'related_links',
            'titles',
            'versions_availability',
          ]),
        ),
      )
      .exactOptional(),
    audio_described: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['true', 'false'])),
      )
      .exactOptional(),
    availability: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['available', 'pending'])),
      )
      .exactOptional(),
    availability_entity_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['episode', 'clip'])),
      )
      .exactOptional(),
    availability_from: z.iso.datetime({ offset: true }).exactOptional(),
    availability_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ondemand', 'webcast', 'simulcast'])),
      )
      .exactOptional(),
    children_of: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    descendants_of: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    duration: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['short', 'medium', 'long'])),
      )
      .exactOptional(),
    entity_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['brand', 'series', 'episode', 'clip'])),
      )
      .exactOptional(),
    format: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    genre: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    group: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8)
      .exactOptional(),
    initial_letter: z.string().length(1).exactOptional(),
    initial_letter_end: z.string().length(1).exactOptional(),
    initial_letter_start: z.string().length(1).exactOptional(),
    initial_letter_strict: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().length(1)),
      )
      .exactOptional(),
    item: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    master_brand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    media_set: z.string().exactOptional(),
    media_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['audio', 'audio_video'])),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(300),
      )
      .default(10)
      .exactOptional(),
    partner_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    partner_pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8)
            .default('s0000001'),
        ),
      )
      .exactOptional(),
    payment_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['free', 'bbcstore', 'uscansvod'])),
      )
      .exactOptional(),
    people: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8)
      .exactOptional(),
    pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    promoted_for: z.string().exactOptional(),
    q: z.string().exactOptional(),
    signed: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['exclusive', 'inclusive', 'exclude'])),
      )
      .exactOptional(),
    tag_name: z.string().exactOptional(),
    tag_scheme: z.string().exactOptional(),
    tleo: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['true', 'false'])),
      )
      .exactOptional(),
    version: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    embargoed: z.enum(['include', 'exclude', 'only']).exactOptional(),
  }),
  response: NitroSchema,
})

export const getPromotionsHandler = defineHandler({
  query: z.object({
    mixin: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('related_links')),
      )
      .exactOptional(),
    context: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(300),
      )
      .default(10)
      .exactOptional(),
    partner_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    partner_pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8)
            .default('s0000001'),
        ),
      )
      .exactOptional(),
    pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    promoted_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    promoted_for: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('current')),
      )
      .exactOptional(),
  }),
  response: NitroSchema,
})

export const getSchedulesHandler = defineHandler({
  query: z.object({
    sort: z.literal('start_date').exactOptional(),
    sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
    mixin: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ancestor_titles', 'images', 'titles'])),
      )
      .exactOptional(),
    authority: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    descendants_of: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    end_from: z.iso.datetime({ offset: true }).exactOptional(),
    end_to: z.iso.datetime({ offset: true }).exactOptional(),
    format: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    genre: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    group: z
      .string()
      .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
      .min(8)
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    id_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    item: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(300),
      )
      .default(10)
      .exactOptional(),
    partner_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    partner_pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8)
            .default('s0000001'),
        ),
      )
      .exactOptional(),
    people: z.string().exactOptional(),
    pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    repeat: z.stringbool().exactOptional(),
    schedule_day: z.iso.date().exactOptional(),
    schedule_day_from: z.iso.date().exactOptional(),
    schedule_day_to: z.iso.date().exactOptional(),
    service_master_brand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    start_from: z.iso.datetime({ offset: true }).exactOptional(),
    start_to: z.iso.datetime({ offset: true }).exactOptional(),
    version: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
  }),
  response: NitroSchema,
})

export const getSchemaHandler = defineHandler({})

export const getServicesHandler = defineHandler({
  query: z.object({
    end_from: z.iso.datetime({ offset: true }).exactOptional(),
    end_to: z.iso.datetime({ offset: true }).exactOptional(),
    mid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(300),
      )
      .default(10)
      .exactOptional(),
    partner_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    partner_pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8)
            .default('s0000001'),
        ),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    service_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'Interactive',
            'Local Radio',
            'Master Brand Only',
            'National Radio',
            'On Demand',
            'Regional Radio',
            'Simulcast',
            'TV',
            'Web Only',
            'Webcast',
          ]),
        ),
      )
      .exactOptional(),
    sid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    start_from: z.iso.datetime({ offset: true }).exactOptional(),
    start_to: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: NitroSchema,
})

export const getV1BrandsPidHandler = defineHandler({
  param: z.object({ pid: z.string() }),
  response: NitroSchema,
})

export const getV1BrandsPidFranchisesIndexHandler = defineHandler({
  param: z.object({ pid: z.string() }),
  response: NitroSchema,
})

export const getV1EpisodesPidHandler = defineHandler({
  param: z.object({ pid: z.string() }),
  response: NitroSchema,
})

export const getV1EpisodesPidAncestorsIndexHandler = defineHandler({
  param: z.object({ pid: z.string() }),
  response: NitroSchema,
})

export const getV1EpisodesPidFormatsIndexHandler = defineHandler({
  param: z.object({ pid: z.string() }),
  response: NitroSchema,
})

export const getV1EpisodesPidGenreGroupsIndexHandler = defineHandler({
  param: z.object({ pid: z.string() }),
  response: NitroSchema,
})

export const getV1ImagesPidHandler = defineHandler({
  param: z.object({ pid: z.string() }),
  response: NitroSchema,
})

export const getV1MasterBrandsMbidHandler = defineHandler({
  param: z.object({ mbid: z.string() }),
  response: NitroSchema,
})

export const getV1PromotionsPidHandler = defineHandler({
  param: z.object({ pid: z.string() }),
  response: NitroSchema,
})

export const getVersionsHandler = defineHandler({
  query: z.object({
    availability: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('available')),
      )
      .exactOptional(),
    descendants_of: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    media_set: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(300),
      )
      .default(10)
      .exactOptional(),
    partner_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    partner_pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8)
            .default('s0000001'),
        ),
      )
      .exactOptional(),
    payment_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['free', 'bbcstore', 'uscansvod'])),
      )
      .exactOptional(),
    pid: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .min(8),
        ),
      )
      .exactOptional(),
    embargoed: z.enum(['include', 'exclude', 'only']).exactOptional(),
  }),
  response: NitroSchema,
})
