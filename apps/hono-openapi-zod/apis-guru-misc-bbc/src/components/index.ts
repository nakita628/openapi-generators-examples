import * as z from 'zod'

export const ErrorModelSchema = z
  .object({
    fault: z
      .object({
        detail: z.object({ errorcode: z.string().exactOptional() }).exactOptional(),
        faultString: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorModel' })

export type ErrorModel = z.infer<typeof ErrorModelSchema>

export const DateRangeSchema = z
  .strictObject({
    end: z.iso.datetime({ offset: true }).exactOptional(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'dateRange' })

export type DateRange = z.infer<typeof DateRangeSchema>

export const AccurateProgrammeTimeSchema = DateRangeSchema

export type AccurateProgrammeTime = z.infer<typeof AccurateProgrammeTimeSchema>

export const BroadcastTimeSchema = z
  .intersection(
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
  .meta({ ref: 'broadcastTime' })

export type BroadcastTime = z.infer<typeof BroadcastTimeSchema>

export const AccurateTimeSchema = BroadcastTimeSchema

export type AccurateTime = z.infer<typeof AccurateTimeSchema>

export const ActualStartSchema = z.iso.datetime({ offset: true }).meta({ ref: 'actual_start' })

export type ActualStart = z.infer<typeof ActualStartSchema>

export const AdvertisingAllowedSchema = z
  .string()
  .regex(/[a-z0-9_]+/)
  .meta({ ref: 'advertising_allowed' })

export type AdvertisingAllowed = z.infer<typeof AdvertisingAllowedSchema>

export const AffectedBySchema = z
  .strictObject({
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
  .meta({ ref: 'affected_by' })

export type AffectedBy = z.infer<typeof AffectedBySchema>

export const AlternateImagesMixinSchema = z
  .strictObject({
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
  .meta({ ref: 'alternate_images_mixin' })

export type AlternateImagesMixin = z.infer<typeof AlternateImagesMixinSchema>

export const PidSchema = z
  .string()
  .regex(/([a-z0-9\.\-]+|.*PID.*)/)
  .meta({ ref: 'pid' })

export type Pid = z.infer<typeof PidSchema>

export const TitleSchema = z.string().meta({ ref: 'title' })

export type Title = z.infer<typeof TitleSchema>

export const ContainersTitleSchema = z.string().meta({ ref: 'containers_title' })

export type ContainersTitle = z.infer<typeof ContainersTitleSchema>

export const PresentationTitleSchema = z.string().meta({ ref: 'presentation_title' })

export type PresentationTitle = z.infer<typeof PresentationTitleSchema>

export const AncestorTitlesSchema = z
  .strictObject({
    brand: z.strictObject({ pid: PidSchema, title: TitleSchema.exactOptional() }).exactOptional(),
    episode: z
      .strictObject({
        brand: z
          .strictObject({ pid: PidSchema, title: TitleSchema.exactOptional() })
          .exactOptional(),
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
  .meta({ ref: 'ancestor_titles' })

export type AncestorTitles = z.infer<typeof AncestorTitlesSchema>

export const ReferenceAttributesSchema = z
  .strictObject({ href: z.string(), result_type: z.string() })
  .meta({ ref: 'referenceAttributes' })

export type ReferenceAttributes = z.infer<typeof ReferenceAttributesSchema>

export const ReferenceSchema = z
  .intersection(
    ReferenceAttributesSchema,
    z.looseObject({
      href_deprecated: z.boolean().exactOptional(),
      result_type_deprecated: z.boolean().exactOptional(),
    }),
  )
  .meta({ ref: 'reference' })

export type Reference = z.infer<typeof ReferenceSchema>

export const AncestorsSchema = ReferenceSchema

export type Ancestors = z.infer<typeof AncestorsSchema>

export const AncestorsTitlesSchema = z
  .strictObject({
    brand: z.strictObject({ pid: PidSchema, title: TitleSchema.exactOptional() }).exactOptional(),
    episode: z
      .strictObject({
        brand: z
          .strictObject({ pid: PidSchema, title: TitleSchema.exactOptional() })
          .exactOptional(),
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
  .meta({ ref: 'ancestors_titles' })

export type AncestorsTitles = z.infer<typeof AncestorsTitlesSchema>

export const PidReferenceSchema = z
  .strictObject({
    href: z.string().exactOptional(),
    pid: PidSchema,
    position: z.int().exactOptional(),
    result_type: z.string(),
  })
  .meta({ ref: 'pidReference' })

export type PidReference = z.infer<typeof PidReferenceSchema>

export const MediaProfileGroupSchema = z
  .strictObject({
    '#text': z.string().exactOptional(),
    context: z.string().exactOptional(),
    pid: PidSchema.exactOptional(),
    platform: z.string().exactOptional(),
    territory: z.string().exactOptional(),
    transport: z.string().exactOptional(),
  })
  .meta({ ref: 'media_profile_group' })

export type MediaProfileGroup = z.infer<typeof MediaProfileGroupSchema>

export const MediaProfileGroupsSchema = z
  .strictObject({ media_profile_group: z.array(MediaProfileGroupSchema).exactOptional() })
  .meta({ ref: 'media_profile_groups' })

export type MediaProfileGroups = z.infer<typeof MediaProfileGroupsSchema>

export const ServiceReferenceSchema = z
  .strictObject({ href: z.string(), result_type: z.string(), sid: z.string() })
  .meta({ ref: 'serviceReference' })

export type ServiceReference = z.infer<typeof ServiceReferenceSchema>

export const AvailabilityDebugSchema = z
  .strictObject({
    availability_of: PidReferenceSchema,
    media_profile_groups: MediaProfileGroupsSchema.exactOptional(),
    service: ServiceReferenceSchema.exactOptional(),
    territory: z.string().exactOptional(),
  })
  .meta({ ref: 'availability-debug' })

export type AvailabilityDebug = z.infer<typeof AvailabilityDebugSchema>

export const AvailabilityOfSchema = z
  .strictObject({
    href: z.string(),
    pid: PidSchema,
    result_type: z.string(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'availability_of' })

export type AvailabilityOf = z.infer<typeof AvailabilityOfSchema>

export const AvailabilityTypeSchema = z
  .enum(['ondemand', 'simulcast', 'webcast'])
  .meta({ ref: 'availability_type' })

export type AvailabilityType = z.infer<typeof AvailabilityTypeSchema>

export const MediaSetSchema = z.string().meta({ ref: 'media_set' })

export type MediaSet = z.infer<typeof MediaSetSchema>

export const RevocationStatusSchema = z.string().meta({ ref: 'revocation_status' })

export type RevocationStatus = z.infer<typeof RevocationStatusSchema>

export const ScheduledTimeSchema = z
  .strictObject({
    end: z.iso.datetime({ offset: true }).exactOptional(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'scheduled_time' })

export type ScheduledTime = z.infer<typeof ScheduledTimeSchema>

export const StatusSchema = z.string().meta({ ref: 'status' })

export type Status = z.infer<typeof StatusSchema>

export const AvailabilitySchema = z
  .strictObject({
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
  .meta({ ref: 'availability' })

export type Availability = z.infer<typeof AvailabilitySchema>

export const AvailabilityMixinSchema = z
  .strictObject({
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
  .meta({ ref: 'availability_mixin' })

export type AvailabilityMixin = z.infer<typeof AvailabilityMixinSchema>

export const AvailableMediaSetsSchema = z
  .strictObject({
    media_sets: z
      .strictObject({
        media_set: z
          .array(
            z.strictObject({
              '#text': z.string().exactOptional(),
              media_sets: z
                .strictObject({
                  media_set: z
                    .array(z.strictObject({ '#text': z.string().exactOptional() }))
                    .min(1),
                })
                .exactOptional(),
            }),
          )
          .min(1),
      })
      .exactOptional(),
  })
  .meta({ ref: 'available_media_sets' })

export type AvailableMediaSets = z.infer<typeof AvailableMediaSetsSchema>

export const AvailableVersionsMediaSetsSchema = z
  .strictObject({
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
  .meta({ ref: 'available_versions_media_sets' })

export type AvailableVersionsMediaSets = z.infer<typeof AvailableVersionsMediaSetsSchema>

export const AvailableMixinsSchema = z
  .strictObject({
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
  .meta({ ref: 'available_mixins' })

export type AvailableMixins = z.infer<typeof AvailableMixinsSchema>

export const WarningItemsSchema = z
  .strictObject({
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
  .meta({ ref: 'warning_items' })

export type WarningItems = z.infer<typeof WarningItemsSchema>

export const WarningTextsSchema = z
  .strictObject({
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
  .meta({ ref: 'warning_texts' })

export type WarningTexts = z.infer<typeof WarningTextsSchema>

export const GuidanceWarningsSchema = z
  .strictObject({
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
  .meta({ ref: 'guidance_warnings' })

export type GuidanceWarnings = z.infer<typeof GuidanceWarningsSchema>

export const AvailableVersionsElementSchema = z
  .strictObject({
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
                types: z
                  .array(z.strictObject({ type: z.array(z.string()).exactOptional() }))
                  .min(1),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'available_versions_element' })

export type AvailableVersionsElement = z.infer<typeof AvailableVersionsElementSchema>

export const AvailableSimulcastsSchema = z
  .strictObject({ available: z.int(), available_versions_element: AvailableVersionsElementSchema })
  .meta({ ref: 'available_simulcasts' })

export type AvailableSimulcasts = z.infer<typeof AvailableSimulcastsSchema>

export const AvailableVersionsSchema = z
  .strictObject({ available: z.int(), available_versions_element: AvailableVersionsElementSchema })
  .meta({ ref: 'available_versions' })

export type AvailableVersions = z.infer<typeof AvailableVersionsSchema>

export const AvailableWebcastsSchema = z
  .strictObject({ available: z.int(), available_versions_element: AvailableVersionsElementSchema })
  .meta({ ref: 'available_webcasts' })

export type AvailableWebcasts = z.infer<typeof AvailableWebcastsSchema>

export const ContributionsMixinContributorNameSchema = z
  .strictObject({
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
  .meta({ ref: 'contributions_mixin_contributor_name' })

export type ContributionsMixinContributorName = z.infer<
  typeof ContributionsMixinContributorNameSchema
>

export const TypeSchema = z.string().meta({ ref: 'type' })

export type Type = z.infer<typeof TypeSchema>

export const ContributionsMixinContributorSchema = z
  .strictObject({
    contributor: z.strictObject({
      contributions_mixin_contributor_name: ContributionsMixinContributorNameSchema.exactOptional(),
      contributor: z.strictObject({
        contributions_mixin_contributor_name:
          ContributionsMixinContributorNameSchema.exactOptional(),
        href: z.string().exactOptional(),
        type: TypeSchema.exactOptional(),
      }),
      href: z.string().exactOptional(),
      type: TypeSchema.exactOptional(),
    }),
  })
  .meta({ ref: 'contributions_mixin_contributor' })

export type ContributionsMixinContributor = z.infer<typeof ContributionsMixinContributorSchema>

export const ContributionsMixinContributionSchema = z
  .strictObject({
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
  .meta({ ref: 'contributions_mixin_contribution' })

export type ContributionsMixinContribution = z.infer<typeof ContributionsMixinContributionSchema>

export const ContributionsMixinSchema = z
  .strictObject({
    contributions: z.strictObject({
      contributions: z.strictObject({
        contributions_mixin_contribution: z
          .array(ContributionsMixinContributionSchema)
          .exactOptional(),
        href: z.string().exactOptional(),
      }),
      contributions_mixin_contribution: z
        .array(ContributionsMixinContributionSchema)
        .exactOptional(),
      href: z.string().exactOptional(),
    }),
  })
  .meta({ ref: 'contributions_mixin' })

export type ContributionsMixin = z.infer<typeof ContributionsMixinSchema>

export const EmbargoedSchema = z.enum(['true', 'false']).meta({ ref: 'embargoed' })

export type Embargoed = z.infer<typeof EmbargoedSchema>

export const ExpectedChildCountSchema = z.int().meta({ ref: 'expected_child_count' })

export type ExpectedChildCount = z.infer<typeof ExpectedChildCountSchema>

export const GenreSchema = z
  .strictObject({
    '#text': z.string().exactOptional(),
    id: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'genre' })

export type Genre = z.infer<typeof GenreSchema>

export const GenreGroupSchema = z
  .strictObject({
    genres: z.strictObject({ genre: z.array(GenreSchema).exactOptional() }),
    id: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'genre_group' })

export type GenreGroup = z.infer<typeof GenreGroupSchema>

export const GenreGroupingsTypeSchema = z
  .strictObject({ genre_group: z.array(GenreGroupSchema).exactOptional() })
  .meta({ ref: 'genreGroupingsType' })

export type GenreGroupingsType = z.infer<typeof GenreGroupingsTypeSchema>

export const IdentifierSchema = z
  .strictObject({
    '#text': z.string().exactOptional(),
    authority: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'identifier' })

export type Identifier = z.infer<typeof IdentifierSchema>

export const IdentifiersSchema = z
  .strictObject({ identifier: z.array(IdentifierSchema).min(1) })
  .meta({ ref: 'identifiers' })

export type Identifiers = z.infer<typeof IdentifiersSchema>

export const DeprecationAttributesSchema = z
  .strictObject({
    deprecated: z.boolean(),
    deprecated_since: z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
    replaced_by: z.string(),
  })
  .meta({ ref: 'deprecationAttributes' })

export type DeprecationAttributes = z.infer<typeof DeprecationAttributesSchema>

export const ImageLinkSchema = z
  .strictObject({
    image: z.union([
      DeprecationAttributesSchema,
      z.object({
        image: z.strictObject({ pid: PidSchema.exactOptional(), template_url: z.string() }),
        pid: PidSchema.exactOptional(),
        template_url: z.string(),
      }),
    ]),
  })
  .meta({ ref: 'image_link' })

export type ImageLink = z.infer<typeof ImageLinkSchema>

export const ImagesMixinSchema = z
  .strictObject({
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
  .meta({ ref: 'images_mixin' })

export type ImagesMixin = z.infer<typeof ImagesMixinSchema>

export const IsEmbeddableSchema = z.boolean().meta({ ref: 'is_embeddable' })

export type IsEmbeddable = z.infer<typeof IsEmbeddableSchema>

export const MidSchema = z.string().meta({ ref: 'mid' })

export type Mid = z.infer<typeof MidSchema>

export const MasterBrandLinkSchema = z
  .strictObject({
    master_brand: z.strictObject({
      href: z.string(),
      master_brand: z.strictObject({ href: z.string(), mid: MidSchema, result_type: z.string() }),
      mid: MidSchema,
      result_type: z.string(),
    }),
  })
  .meta({ ref: 'master_brand_link' })

export type MasterBrandLink = z.infer<typeof MasterBrandLinkSchema>

export const PreviousNextMixinSchema = z
  .strictObject({
    previous_next: z.strictObject({
      next: ReferenceSchema.exactOptional(),
      previous: ReferenceSchema.exactOptional(),
      previous_next: z.strictObject({
        next: ReferenceSchema.exactOptional(),
        previous: ReferenceSchema.exactOptional(),
      }),
    }),
  })
  .meta({ ref: 'previous_next_mixin' })

export type PreviousNextMixin = z.infer<typeof PreviousNextMixinSchema>

export const FormatSchema = z
  .strictObject({ '#text': z.string().exactOptional(), format_id: z.string().exactOptional() })
  .meta({ ref: 'format' })

export type Format = z.infer<typeof FormatSchema>

export const ProgrammeFormatsSchema = z
  .strictObject({ format: z.array(FormatSchema).min(1) })
  .meta({ ref: 'programme_formats' })

export type ProgrammeFormats = z.infer<typeof ProgrammeFormatsSchema>

export const ProgrammeTypeSchema = z
  .strictObject({ value: z.string() })
  .meta({ ref: 'programme_type' })

export type ProgrammeType = z.infer<typeof ProgrammeTypeSchema>

export const IsExternalSchema = z.boolean().meta({ ref: 'is_external' })

export type IsExternal = z.infer<typeof IsExternalSchema>

export const PositionSchema = z.int().meta({ ref: 'position' })

export type Position = z.infer<typeof PositionSchema>

export const LongSchema = z.string().meta({ ref: 'long' })

export type Long = z.infer<typeof LongSchema>

export const MediumSchema = z.string().meta({ ref: 'medium' })

export type Medium = z.infer<typeof MediumSchema>

export const ShortSchema = z.string().meta({ ref: 'short' })

export type Short = z.infer<typeof ShortSchema>

export const SynopsesSchema = z
  .strictObject({
    long: LongSchema.exactOptional(),
    medium: MediumSchema.exactOptional(),
    short: ShortSchema.exactOptional(),
  })
  .meta({ ref: 'synopses' })

export type Synopses = z.infer<typeof SynopsesSchema>

export const UriSchema = z.string().meta({ ref: 'uri' })

export type Uri = z.infer<typeof UriSchema>

export const RelatedLinkSchema = z
  .strictObject({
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
  .meta({ ref: 'related_link' })

export type RelatedLink = z.infer<typeof RelatedLinkSchema>

export const RelatedLinksSchema = z
  .strictObject({ related_link: z.array(RelatedLinkSchema).exactOptional() })
  .meta({ ref: 'related_links' })

export type RelatedLinks = z.infer<typeof RelatedLinksSchema>

export const ReleaseDateGroupSchema = z
  .strictObject({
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
  .meta({ ref: 'release_date_group' })

export type ReleaseDateGroup = z.infer<typeof ReleaseDateGroupSchema>

export const UpdatedTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'updated_time' })

export type UpdatedTime = z.infer<typeof UpdatedTimeSchema>

export const BrandSchema = z
  .strictObject({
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
  .meta({ ref: 'brand' })

export type Brand = z.infer<typeof BrandSchema>

export const IdSchema = z
  .strictObject({
    '#text': z.string().exactOptional(),
    authority: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'id' })

export type Id = z.infer<typeof IdSchema>

export const IdsSchema = z.strictObject({ id: z.array(IdSchema).min(1) }).meta({ ref: 'ids' })

export type Ids = z.infer<typeof IdsSchema>

export const IsAudioDescribedSchema = z.boolean().meta({ ref: 'is_audio_described' })

export type IsAudioDescribed = z.infer<typeof IsAudioDescribedSchema>

export const IsBlankedSchema = z.boolean().meta({ ref: 'is_blanked' })

export type IsBlanked = z.infer<typeof IsBlankedSchema>

export const IsCriticalSchema = z.boolean().meta({ ref: 'is_critical' })

export type IsCritical = z.infer<typeof IsCriticalSchema>

export const IsRepeatSchema = z.boolean().meta({ ref: 'is_repeat' })

export type IsRepeat = z.infer<typeof IsRepeatSchema>

export const IsSimulcastSchema = z.boolean().meta({ ref: 'is_simulcast' })

export type IsSimulcast = z.infer<typeof IsSimulcastSchema>

export const TxTimeSchema = z
  .strictObject({
    credits_showing: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'tx_time' })

export type TxTime = z.infer<typeof TxTimeSchema>

export const BroadcastSchema = z
  .strictObject({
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
  .meta({ ref: 'broadcast' })

export type Broadcast = z.infer<typeof BroadcastSchema>

export const BroadcastOfSchema = PidReferenceSchema

export type BroadcastOf = z.infer<typeof BroadcastOfSchema>

export const SidSchema = z
  .string()
  .regex(/[a-z0-9A-Z_\.\-]+/)
  .meta({ ref: 'sid' })

export type Sid = z.infer<typeof SidSchema>

export const BroadcasterSchema = z
  .strictObject({ href: z.string(), result_type: z.string(), sid: SidSchema })
  .meta({ ref: 'broadcaster' })

export type Broadcaster = z.infer<typeof BroadcasterSchema>

export const CaptionSchema = z.string().meta({ ref: 'caption' })

export type Caption = z.infer<typeof CaptionSchema>

export const CatalogueNumberSchema = z.string().min(1).max(32).meta({ ref: 'catalogue_number' })

export type CatalogueNumber = z.infer<typeof CatalogueNumberSchema>

export const MusicCodeSchema = z.string().min(1).max(8).meta({ ref: 'music_code' })

export type MusicCode = z.infer<typeof MusicCodeSchema>

export const OffsetInSchema = z
  .strictObject({
    href: z.string(),
    offset: z.int().exactOptional(),
    position: z.number().exactOptional(),
    programme: PidSchema,
    version: PidSchema,
  })
  .meta({ ref: 'offset_in' })

export type OffsetIn = z.infer<typeof OffsetInSchema>

export const OffsetsSchema = z
  .strictObject({ offset_in: z.array(OffsetInSchema).exactOptional() })
  .meta({ ref: 'offsets' })

export type Offsets = z.infer<typeof OffsetsSchema>

export const PlayedInLinksSchema = z
  .strictObject({
    played_in: z
      .strictObject({
        href: z.string().exactOptional(),
        played_in: z
          .strictObject({
            href: z.string().exactOptional(),
            result_type: z.string().exactOptional(),
          })
          .exactOptional(),
        result_type: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'played_in_links' })

export type PlayedInLinks = z.infer<typeof PlayedInLinksSchema>

export const PlayEventSchema = z
  .strictObject({
    offset: z.int().exactOptional(),
    pid: PidSchema,
    played_in_links: z.array(PlayedInLinksSchema).exactOptional(),
    position: z.number().exactOptional(),
    synopses: SynopsesSchema.exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ ref: 'play_event' })

export type PlayEvent = z.infer<typeof PlayEventSchema>

export const PlayEventsSchema = z
  .strictObject({ play_event: z.array(PlayEventSchema).exactOptional() })
  .meta({ ref: 'play_events' })

export type PlayEvents = z.infer<typeof PlayEventsSchema>

export const PublisherSchema = z.string().min(1).max(255).meta({ ref: 'publisher' })

export type Publisher = z.infer<typeof PublisherSchema>

export const RecordLabelSchema = z.string().min(1).max(255).meta({ ref: 'record_label' })

export type RecordLabel = z.infer<typeof RecordLabelSchema>

export const RecordingDateSchema = z.string().min(4).max(10).meta({ ref: 'recording_date' })

export type RecordingDate = z.infer<typeof RecordingDateSchema>

export const ReleaseTitleSchema = z.string().min(1).max(255).meta({ ref: 'release_title' })

export type ReleaseTitle = z.infer<typeof ReleaseTitleSchema>

export const SnippetUrlSchema = z.string().meta({ ref: 'snippet_url' })

export type SnippetUrl = z.infer<typeof SnippetUrlSchema>

export const SourceMediaSchema = z.string().min(1).max(64).meta({ ref: 'source_media' })

export type SourceMedia = z.infer<typeof SourceMediaSchema>

export const TrackNumberSchema = z.string().min(1).max(8).meta({ ref: 'track_number' })

export type TrackNumber = z.infer<typeof TrackNumberSchema>

export const TrackSideSchema = z.string().min(1).max(8).meta({ ref: 'track_side' })

export type TrackSide = z.infer<typeof TrackSideSchema>

export const ItemSchema = z
  .strictObject({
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
  .meta({ ref: 'item' })

export type Item = z.infer<typeof ItemSchema>

export const ChapterSchema = ItemSchema

export type Chapter = z.infer<typeof ChapterSchema>

export const DeprecatedReferenceElementSchema = z
  .intersection(ReferenceAttributesSchema, DeprecationAttributesSchema)
  .meta({ ref: 'deprecatedReferenceElement' })

export type DeprecatedReferenceElement = z.infer<typeof DeprecatedReferenceElementSchema>

export const GenreGroupsTypeSchema = z
  .intersection(
    DeprecatedReferenceElementSchema,
    z.looseObject({ genre_group: z.array(GenreGroupSchema).exactOptional() }),
  )
  .meta({ ref: 'genreGroupsType' })

export type GenreGroupsType = z.infer<typeof GenreGroupsTypeSchema>

export const MediaTypeSchema = z.enum(['Video', 'Audio']).meta({ ref: 'media_type' })

export type MediaType = z.infer<typeof MediaTypeSchema>

export const OriginalVersionDurationSchema = z
  .strictObject({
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
  .meta({ ref: 'original_version_duration' })

export type OriginalVersionDuration = z.infer<typeof OriginalVersionDurationSchema>

export const VersionAvailabilitySchema = z
  .strictObject({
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
  .meta({ ref: 'version_availability' })

export type VersionAvailability = z.infer<typeof VersionAvailabilitySchema>

export const VersionAvailabilityMixinSchema = z
  .strictObject({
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
                types: z
                  .array(z.strictObject({ type: z.array(z.string()).exactOptional() }))
                  .min(1),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'version_availability_mixin' })

export type VersionAvailabilityMixin = z.infer<typeof VersionAvailabilityMixinSchema>

export const VersionsSchema = z
  .strictObject({ available: z.int(), version_availability_mixin: VersionAvailabilityMixinSchema })
  .meta({ ref: 'versions' })

export type Versions = z.infer<typeof VersionsSchema>

export const VersionsMixinSchema = z
  .strictObject({
    available_simulcasts: AvailableSimulcastsSchema.exactOptional(),
    available_versions: AvailableVersionsSchema.exactOptional(),
    available_webcasts: AvailableWebcastsSchema.exactOptional(),
    versions: z.array(VersionsSchema).exactOptional(),
  })
  .meta({ ref: 'versions_mixin' })

export type VersionsMixin = z.infer<typeof VersionsMixinSchema>

export const ClipSchema = z
  .strictObject({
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
  .meta({ ref: 'clip' })

export type Clip = z.infer<typeof ClipSchema>

export const ClipOfSchema = PidReferenceSchema

export type ClipOf = z.infer<typeof ClipOfSchema>

export const CodeSchema = z.string().meta({ ref: 'code' })

export type Code = z.infer<typeof CodeSchema>

export const ForProgrammeSchema = z
  .strictObject({ href: z.string().exactOptional() })
  .meta({ ref: 'for_programme' })

export type ForProgramme = z.infer<typeof ForProgrammeSchema>

export const ForProgrammesSchema = z
  .strictObject({ for_programme: z.array(ForProgrammeSchema).exactOptional() })
  .meta({ ref: 'for_programmes' })

export type ForProgrammes = z.infer<typeof ForProgrammesSchema>

export const ScheduledSchema = z
  .strictObject({
    end: z.iso.datetime({ offset: true }).exactOptional(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'scheduled' })

export type Scheduled = z.infer<typeof ScheduledSchema>

export const UrlKeySchema = z.string().meta({ ref: 'url_key' })

export type UrlKey = z.infer<typeof UrlKeySchema>

export const GroupBodySchema = z
  .strictObject({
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
  .meta({ ref: 'group-body' })

export type GroupBody = z.infer<typeof GroupBodySchema>

export const CollectionSchema = GroupBodySchema

export type Collection = z.infer<typeof CollectionSchema>

export const CompetitionWarningSchema = z.boolean().meta({ ref: 'competition_warning' })

export type CompetitionWarning = z.infer<typeof CompetitionWarningSchema>

export const ContextSchema = z
  .strictObject({
    cascades_to_descendants: z.boolean().exactOptional(),
    href: z.string().exactOptional(),
    pid: PidSchema,
    result_type: z.string(),
  })
  .meta({ ref: 'context' })

export type Context = z.infer<typeof ContextSchema>

export const ContributorNameSchema = z
  .strictObject({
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
  .meta({ ref: 'contributor_name' })

export type ContributorName = z.infer<typeof ContributorNameSchema>

export const ContributorToSchema = z
  .strictObject({ href: z.string(), result_type: z.string() })
  .meta({ ref: 'contributor_to' })

export type ContributorTo = z.infer<typeof ContributorToSchema>

export const DisambiguationSchema = z.string().meta({ ref: 'disambiguation' })

export type Disambiguation = z.infer<typeof DisambiguationSchema>

export const ContributorSchema = z
  .strictObject({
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
  .meta({ ref: 'contributor' })

export type Contributor = z.infer<typeof ContributorSchema>

export const CreditsTimeSchema = z
  .strictObject({
    squeeze_end: z.iso.datetime({ offset: true }).exactOptional(),
    squeeze_start: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'credits_time' })

export type CreditsTime = z.infer<typeof CreditsTimeSchema>

export const DatumSchema = z.string().meta({ ref: 'datum' })

export type Datum = z.infer<typeof DatumSchema>

export const DataSchema = z
  .strictObject({ datum: DatumSchema.exactOptional() })
  .meta({ ref: 'data' })

export type Data = z.infer<typeof DataSchema>

export const DateRange2Schema = DateRangeSchema

export type DateRange2 = z.infer<typeof DateRange2Schema>

export const DependencyOnSchema = z
  .strictObject({ filter: z.string().exactOptional(), value: z.string().exactOptional() })
  .meta({ ref: 'dependency_on' })

export type DependencyOn = z.infer<typeof DependencyOnSchema>

export const DeprecatedSchema = z
  .strictObject({
    deprecated_since: z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
    name: z.string(),
    replaced_by: z.string().exactOptional(),
    replacement_type: z.string().exactOptional(),
    type: z.string(),
  })
  .meta({ ref: 'deprecated' })

export type Deprecated = z.infer<typeof DeprecatedSchema>

export const DeprecationsSchema = z
  .strictObject({ deprecated: z.array(DeprecatedSchema).exactOptional() })
  .meta({ ref: 'deprecations' })

export type Deprecations = z.infer<typeof DeprecationsSchema>

export const DescriptionSchema = z.string().meta({ ref: 'description' })

export type Description = z.infer<typeof DescriptionSchema>

export const DimensionsSchema = z
  .strictObject({ height: z.int().exactOptional(), width: z.int().exactOptional() })
  .meta({ ref: 'dimensions' })

export type Dimensions = z.infer<typeof DimensionsSchema>

export const EndSchema = z.iso.datetime({ offset: true }).meta({ ref: 'end' })

export type End = z.infer<typeof EndSchema>

export const EndTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'end_time' })

export type EndTime = z.infer<typeof EndTimeSchema>

export const HasGuidanceSchema = z.boolean().meta({ ref: 'has_guidance' })

export type HasGuidance = z.infer<typeof HasGuidanceSchema>

export const IsStackedSchema = z.boolean().meta({ ref: 'is_stacked' })

export type IsStacked = z.infer<typeof IsStackedSchema>

export const EpisodeSchema = z
  .strictObject({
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
  .meta({ ref: 'episode' })

export type Episode = z.infer<typeof EpisodeSchema>

export const EpisodeOfSchema = PidReferenceSchema

export type EpisodeOf = z.infer<typeof EpisodeOfSchema>

export const ErrorNameSchema = z.string().meta({ ref: 'error-name' })

export type ErrorName = z.infer<typeof ErrorNameSchema>

export const ExprSchema = z.string().meta({ ref: 'expr' })

export type Expr = z.infer<typeof ExprSchema>

export const FormatStringSchema = z.string().meta({ ref: 'format-string' })

export type FormatString = z.infer<typeof FormatStringSchema>

export const MessageSchema = z.string().meta({ ref: 'message' })

export type Message = z.infer<typeof MessageSchema>

export const RetryableSchema = z.boolean().meta({ ref: 'retryable' })

export type Retryable = z.infer<typeof RetryableSchema>

export const XqueryVersionSchema = z
  .enum(['1.0-ml', '0.9-ml', '1.0', 'XSLT'])
  .meta({ description: 'The XQuery language version.' })
  .meta({ ref: 'xquery-version' })

export type XqueryVersion = z.infer<typeof XqueryVersionSchema>

export const ErrorSchema = z
  .strictObject({
    code: CodeSchema,
    data: DataSchema,
    'error-name': ErrorNameSchema,
    expr: ExprSchema,
    'format-string': FormatStringSchema,
    message: MessageSchema,
    retryable: RetryableSchema,
    'xquery-version': XqueryVersionSchema,
  })
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorsSchema = z
  .strictObject({ error: ErrorSchema.exactOptional() })
  .meta({ ref: 'errors' })

export type Errors = z.infer<typeof ErrorsSchema>

export const ReleaseStatusTypeSchema = z
  .enum(['alpha', 'beta', 'supported', 'deprecated'])
  .meta({ ref: 'release_status_type' })

export type ReleaseStatusType = z.infer<typeof ReleaseStatusTypeSchema>

export const OptionSchema = z
  .strictObject({
    href: z.string().exactOptional(),
    release_status: ReleaseStatusTypeSchema.exactOptional(),
    title: z.string(),
    value: z.string(),
  })
  .meta({ ref: 'option' })

export type Option = z.infer<typeof OptionSchema>

export const ProhibitsSchema = z
  .strictObject({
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
  .meta({ ref: 'prohibits' })

export type Prohibits = z.infer<typeof ProhibitsSchema>

export const FilterSchema = z
  .strictObject({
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
  .meta({ ref: 'filter' })

export type Filter = z.infer<typeof FilterSchema>

export const UnstableFiltersSchema = z
  .strictObject({ filter: z.array(FilterSchema).exactOptional() })
  .meta({ ref: 'unstable_filters' })

export type UnstableFilters = z.infer<typeof UnstableFiltersSchema>

export const FiltersSchema = z
  .strictObject({
    filter: z.array(FilterSchema).exactOptional(),
    unstable_filters: UnstableFiltersSchema.exactOptional(),
  })
  .meta({ ref: 'filters' })

export type Filters = z.infer<typeof FiltersSchema>

export const MixinSchema = z
  .strictObject({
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
  .meta({ ref: 'mixin' })

export type Mixin = z.infer<typeof MixinSchema>

export const UnstableMixinsSchema = z
  .strictObject({ mixin: z.array(MixinSchema).exactOptional() })
  .meta({ ref: 'unstable_mixins' })

export type UnstableMixins = z.infer<typeof UnstableMixinsSchema>

export const MixinsSchema = z
  .strictObject({
    mixin: z.array(MixinSchema).exactOptional(),
    unstable_mixins: UnstableMixinsSchema.exactOptional(),
  })
  .meta({ ref: 'mixins' })

export type Mixins = z.infer<typeof MixinsSchema>

export const SortDirectionSchema = z
  .strictObject({ href: z.string(), is_default: z.string(), name: z.string(), value: z.string() })
  .meta({ ref: 'sort_direction' })

export type SortDirection = z.infer<typeof SortDirectionSchema>

export const SortSchema = z
  .strictObject({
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
  .meta({ ref: 'sort' })

export type Sort = z.infer<typeof SortSchema>

export const UnstableSortsSchema = z
  .strictObject({ sort: z.array(SortSchema).exactOptional() })
  .meta({ ref: 'unstable_sorts' })

export type UnstableSorts = z.infer<typeof UnstableSortsSchema>

export const SortsSchema = z
  .strictObject({
    sort: z.array(SortSchema).exactOptional(),
    unstable_sorts: UnstableSortsSchema.exactOptional(),
  })
  .meta({ ref: 'sorts' })

export type Sorts = z.infer<typeof SortsSchema>

export const FeedSchema = z
  .strictObject({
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
  .meta({ ref: 'feed' })

export type Feed = z.infer<typeof FeedSchema>

export const FeedsSchema = z
  .strictObject({
    deployment_root: z.string().exactOptional(),
    deprecations: DeprecationsSchema.exactOptional(),
    feed: z.array(FeedSchema).exactOptional(),
  })
  .meta({ ref: 'feeds' })

export type Feeds = z.infer<typeof FeedsSchema>

export const FocusPointSchema = z
  .strictObject({ x: z.int().exactOptional(), y: z.int().exactOptional() })
  .meta({ ref: 'focus_point' })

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

export const SizeSchema = z
  .strictObject({ units: z.string().exactOptional() })
  .meta({ ref: 'size' })

export type Size = z.infer<typeof SizeSchema>

export const SourceAssetSchema = z
  .strictObject({
    dimensions: DimensionsSchema.exactOptional(),
    focus_point: FocusPointSchema.exactOptional(),
    mime_type: z.string().exactOptional(),
    size: SizeSchema.exactOptional(),
    uri: z.string().exactOptional(),
  })
  .meta({ ref: 'source_asset' })

export type SourceAsset = z.infer<typeof SourceAssetSchema>

export const ImageSchema = z
  .strictObject({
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
  .meta({ ref: 'image' })

export type Image = z.infer<typeof ImageSchema>

export const IsConcreteSchema = z.boolean().meta({ ref: 'is_concrete' })

export type IsConcrete = z.infer<typeof IsConcreteSchema>

export const IsDownloadableSchema = z.boolean().meta({ ref: 'is_downloadable' })

export type IsDownloadable = z.infer<typeof IsDownloadableSchema>

export const IsSignedSchema = z.boolean().meta({ ref: 'is_signed' })

export type IsSigned = z.infer<typeof IsSignedSchema>

export const IsStreamableSchema = z.boolean().meta({ ref: 'is_streamable' })

export type IsStreamable = z.infer<typeof IsStreamableSchema>

export const ItemOfSchema = ReferenceSchema

export type ItemOf = z.infer<typeof ItemOfSchema>

export const ItemsForSchema = ReferenceSchema

export type ItemsFor = z.infer<typeof ItemsForSchema>

export const NameSchema = z.string().meta({ ref: 'name' })

export type Name = z.infer<typeof NameSchema>

export const MasterBrandSchema = z
  .strictObject({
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
  .meta({ ref: 'master_brand' })

export type MasterBrand = z.infer<typeof MasterBrandSchema>

export const MediaAvailabilityTimeSchema = DateRangeSchema

export type MediaAvailabilityTime = z.infer<typeof MediaAvailabilityTimeSchema>

export const MusicSchema = ItemSchema

export type Music = z.infer<typeof MusicSchema>

export const NextSchema = z.strictObject({ href: z.string() }).meta({ ref: 'next' })

export type Next = z.infer<typeof NextSchema>

export const PreviousSchema = z.strictObject({ href: z.string() }).meta({ ref: 'previous' })

export type Previous = z.infer<typeof PreviousSchema>

export const PaginationSchema = z
  .strictObject({ next: NextSchema.exactOptional(), previous: PreviousSchema.exactOptional() })
  .meta({ ref: 'pagination' })

export type Pagination = z.infer<typeof PaginationSchema>

export const PrioritySchema = z.int().meta({ ref: 'priority' })

export type Priority = z.infer<typeof PrioritySchema>

export const PromotedBySchema = z.string().meta({ ref: 'promoted_by' })

export type PromotedBy = z.infer<typeof PromotedBySchema>

export const PromotedForSchema = z.string().meta({ ref: 'promoted_for' })

export type PromotedFor = z.infer<typeof PromotedForSchema>

export const StartTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'start_time' })

export type StartTime = z.infer<typeof StartTimeSchema>

export const UrlSchema = z.string().meta({ ref: 'url' })

export type Url = z.infer<typeof UrlSchema>

export const PromotionSchema = z
  .strictObject({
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
  .meta({ ref: 'promotion' })

export type Promotion = z.infer<typeof PromotionSchema>

export const SeriesSchema = z
  .strictObject({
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
  .meta({ ref: 'series' })

export type Series = z.infer<typeof SeriesSchema>

export const RegionSchema = z.string().meta({ ref: 'region' })

export type Region = z.infer<typeof RegionSchema>

export const ServiceSchema = z
  .strictObject({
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
  .meta({ ref: 'service' })

export type Service = z.infer<typeof ServiceSchema>

export const TypesWithIdSchema = z
  .strictObject({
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
  .meta({ ref: 'types_with_id' })

export type TypesWithId = z.infer<typeof TypesWithIdSchema>

export const VersionTypesWithIdSchema = z
  .strictObject({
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
  .meta({ ref: 'version_types_with_id' })

export type VersionTypesWithId = z.infer<typeof VersionTypesWithIdSchema>

export const WarningSchema = z
  .strictObject({
    '#text': z.string().exactOptional(),
    short_description: z.string().exactOptional(),
    warning_code: z.string().exactOptional(),
  })
  .meta({ ref: 'warning' })

export type Warning = z.infer<typeof WarningSchema>

export const WarningTextSchema = z
  .strictObject({ '#text': z.string().exactOptional(), length: z.string().exactOptional() })
  .meta({ ref: 'warning_text' })

export type WarningText = z.infer<typeof WarningTextSchema>

export const WarningsSchema = z
  .strictObject({
    warning: z.array(WarningSchema).exactOptional(),
    warning_text: z.array(WarningTextSchema).exactOptional(),
  })
  .meta({ ref: 'warnings' })

export type Warnings = z.infer<typeof WarningsSchema>

export const VersionGroupSchema = z
  .strictObject({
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
  .meta({ ref: 'version_group' })

export type VersionGroup = z.infer<typeof VersionGroupSchema>

export const PublicationRightsSchema = z
  .strictObject({
    '#text': z.string().exactOptional(),
    context: z.string().exactOptional(),
    platform: z.string().exactOptional(),
    territory: z.string().exactOptional(),
    transport: z.string().exactOptional(),
  })
  .meta({ ref: 'publication_rights' })

export type PublicationRights = z.infer<typeof PublicationRightsSchema>

export const ScheduledPublicationRightsSchema = z
  .strictObject({ publication_rights: z.array(PublicationRightsSchema).exactOptional() })
  .meta({ ref: 'scheduled_publication_rights' })

export type ScheduledPublicationRights = z.infer<typeof ScheduledPublicationRightsSchema>

export const WindowSchema = z
  .strictObject({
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
  .meta({ ref: 'window' })

export type Window = z.infer<typeof WindowSchema>

export const ResultsSchema = z
  .strictObject({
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
  .meta({ ref: 'results' })

export type Results = z.infer<typeof ResultsSchema>

export const NitroSchema = z
  .looseObject({
    deprecations: DeprecationsSchema.exactOptional(),
    filters: FiltersSchema.exactOptional(),
    mixins: MixinsSchema.exactOptional(),
    pagination: PaginationSchema.exactOptional(),
    results: ResultsSchema.exactOptional(),
    sorts: SortsSchema.exactOptional(),
  })
  .meta({ ref: 'nitro' })

export type Nitro = z.infer<typeof NitroSchema>

export const OtherSchema = ItemSchema

export type Other = z.infer<typeof OtherSchema>

export const PartnerSchema = PidSchema

export type Partner = z.infer<typeof PartnerSchema>

export const PromotionOfSchema = PidReferenceSchema

export type PromotionOf = z.infer<typeof PromotionOfSchema>

export const PublishedTimeSchema = BroadcastTimeSchema

export type PublishedTime = z.infer<typeof PublishedTimeSchema>

export const ScheduleDateSchema = z
  .string()
  .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)
  .meta({ ref: 'schedule_date' })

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
