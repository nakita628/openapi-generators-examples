import * as v from 'valibot'

export const ErrorModelSchema = v.pipe(
  v.partial(
    v.object({
      fault: v.partial(
        v.object({
          detail: v.partial(v.object({ errorcode: v.string() })),
          faultString: v.string(),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'ErrorModel' }),
)

export type ErrorModel = v.InferOutput<typeof ErrorModelSchema>

export const DateRangeSchema = v.pipe(
  v.partial(
    v.strictObject({
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'dateRange' }),
)

export type DateRange = v.InferOutput<typeof DateRangeSchema>

export const AccurateProgrammeTimeSchema = DateRangeSchema

export type AccurateProgrammeTime = v.InferOutput<typeof AccurateProgrammeTimeSchema>

export const BroadcastTimeSchema = v.pipe(
  v.intersect([
    DateRangeSchema,
    v.partial(
      v.looseObject({
        duration: v.pipe(
          v.string(),
          v.regex(
            /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'broadcastTime' }),
)

export type BroadcastTime = v.InferOutput<typeof BroadcastTimeSchema>

export const AccurateTimeSchema = BroadcastTimeSchema

export type AccurateTime = v.InferOutput<typeof AccurateTimeSchema>

export const ActualStartSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'actual_start' }),
)

export type ActualStart = v.InferOutput<typeof ActualStartSchema>

export const AdvertisingAllowedSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-z0-9_]+/)),
  v.metadata({ ref: 'advertising_allowed' }),
)

export type AdvertisingAllowed = v.InferOutput<typeof AdvertisingAllowedSchema>

export const AffectedBySchema = v.pipe(
  v.partial(
    v.strictObject({
      filter: v.array(
        v.strictObject({
          description: v.string(),
          filter: v.optional(
            v.array(v.strictObject({ description: v.string(), name: v.string() })),
          ),
          name: v.string(),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'affected_by' }),
)

export type AffectedBy = v.InferOutput<typeof AffectedBySchema>

export const AlternateImagesMixinSchema = v.pipe(
  v.strictObject({
    alternate_images: v.partial(
      v.strictObject({
        alternate_image: v.array(
          v.strictObject({
            alternate_images: v.partial(
              v.strictObject({
                alternate_image: v.array(
                  v.strictObject({
                    href: v.optional(v.string()),
                    template_url: v.string(),
                    type: v.optional(v.string()),
                  }),
                ),
              }),
            ),
            href: v.optional(v.string()),
            template_url: v.string(),
            type: v.optional(v.string()),
          }),
        ),
      }),
    ),
  }),
  v.metadata({ ref: 'alternate_images_mixin' }),
)

export type AlternateImagesMixin = v.InferOutput<typeof AlternateImagesMixinSchema>

export const PidSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([a-z0-9\.\-]+|.*PID.*)/)),
  v.metadata({ ref: 'pid' }),
)

export type Pid = v.InferOutput<typeof PidSchema>

export const TitleSchema = v.pipe(v.string(), v.metadata({ ref: 'title' }))

export type Title = v.InferOutput<typeof TitleSchema>

export const ContainersTitleSchema = v.pipe(v.string(), v.metadata({ ref: 'containers_title' }))

export type ContainersTitle = v.InferOutput<typeof ContainersTitleSchema>

export const PresentationTitleSchema = v.pipe(v.string(), v.metadata({ ref: 'presentation_title' }))

export type PresentationTitle = v.InferOutput<typeof PresentationTitleSchema>

export const AncestorTitlesSchema = v.pipe(
  v.partial(
    v.strictObject({
      brand: v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) }),
      episode: v.strictObject({
        brand: v.optional(v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) })),
        containers_title: v.optional(ContainersTitleSchema),
        episode: v.optional(
          v.strictObject({
            containers_title: v.optional(ContainersTitleSchema),
            pid: PidSchema,
            presentation_title: v.optional(PresentationTitleSchema),
            title: v.optional(TitleSchema),
          }),
        ),
        pid: PidSchema,
        presentation_title: v.optional(PresentationTitleSchema),
        series: v.optional(
          v.pipe(
            v.array(v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) })),
            v.maxLength(5),
          ),
        ),
        title: v.optional(TitleSchema),
      }),
      series: v.pipe(
        v.array(v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) })),
        v.maxLength(5),
      ),
    }),
  ),
  v.metadata({ ref: 'ancestor_titles' }),
)

export type AncestorTitles = v.InferOutput<typeof AncestorTitlesSchema>

export const ReferenceAttributesSchema = v.pipe(
  v.strictObject({ href: v.string(), result_type: v.string() }),
  v.metadata({ ref: 'referenceAttributes' }),
)

export type ReferenceAttributes = v.InferOutput<typeof ReferenceAttributesSchema>

export const ReferenceSchema = v.pipe(
  v.intersect([
    ReferenceAttributesSchema,
    v.partial(v.looseObject({ href_deprecated: v.boolean(), result_type_deprecated: v.boolean() })),
  ]),
  v.metadata({ ref: 'reference' }),
)

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const AncestorsSchema = ReferenceSchema

export type Ancestors = v.InferOutput<typeof AncestorsSchema>

export const AncestorsTitlesSchema = v.pipe(
  v.partial(
    v.strictObject({
      brand: v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) }),
      episode: v.strictObject({
        brand: v.optional(v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) })),
        containers_title: v.optional(ContainersTitleSchema),
        episode: v.optional(
          v.strictObject({
            containers_title: v.optional(ContainersTitleSchema),
            pid: PidSchema,
            presentation_title: v.optional(PresentationTitleSchema),
            title: v.optional(TitleSchema),
          }),
        ),
        pid: PidSchema,
        presentation_title: v.optional(PresentationTitleSchema),
        series: v.optional(
          v.pipe(
            v.array(v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) })),
            v.maxLength(5),
          ),
        ),
        title: v.optional(TitleSchema),
      }),
      series: v.pipe(
        v.array(v.strictObject({ pid: PidSchema, title: v.optional(TitleSchema) })),
        v.maxLength(5),
      ),
    }),
  ),
  v.metadata({ ref: 'ancestors_titles' }),
)

export type AncestorsTitles = v.InferOutput<typeof AncestorsTitlesSchema>

export const PidReferenceSchema = v.pipe(
  v.strictObject({
    href: v.optional(v.string()),
    pid: PidSchema,
    position: v.optional(v.pipe(v.number(), v.integer())),
    result_type: v.string(),
  }),
  v.metadata({ ref: 'pidReference' }),
)

export type PidReference = v.InferOutput<typeof PidReferenceSchema>

export const MediaProfileGroupSchema = v.pipe(
  v.partial(
    v.strictObject({
      '#text': v.string(),
      context: v.string(),
      pid: PidSchema,
      platform: v.string(),
      territory: v.string(),
      transport: v.string(),
    }),
  ),
  v.metadata({ ref: 'media_profile_group' }),
)

export type MediaProfileGroup = v.InferOutput<typeof MediaProfileGroupSchema>

export const MediaProfileGroupsSchema = v.pipe(
  v.partial(v.strictObject({ media_profile_group: v.array(MediaProfileGroupSchema) })),
  v.metadata({ ref: 'media_profile_groups' }),
)

export type MediaProfileGroups = v.InferOutput<typeof MediaProfileGroupsSchema>

export const ServiceReferenceSchema = v.pipe(
  v.strictObject({ href: v.string(), result_type: v.string(), sid: v.string() }),
  v.metadata({ ref: 'serviceReference' }),
)

export type ServiceReference = v.InferOutput<typeof ServiceReferenceSchema>

export const AvailabilityDebugSchema = v.pipe(
  v.strictObject({
    availability_of: PidReferenceSchema,
    media_profile_groups: v.optional(MediaProfileGroupsSchema),
    service: v.optional(ServiceReferenceSchema),
    territory: v.optional(v.string()),
  }),
  v.metadata({ ref: 'availability-debug' }),
)

export type AvailabilityDebug = v.InferOutput<typeof AvailabilityDebugSchema>

export const AvailabilityOfSchema = v.pipe(
  v.strictObject({
    href: v.string(),
    pid: PidSchema,
    result_type: v.string(),
    type: v.optional(v.string()),
  }),
  v.metadata({ ref: 'availability_of' }),
)

export type AvailabilityOf = v.InferOutput<typeof AvailabilityOfSchema>

export const AvailabilityTypeSchema = v.pipe(
  v.picklist(['ondemand', 'simulcast', 'webcast']),
  v.metadata({ ref: 'availability_type' }),
)

export type AvailabilityType = v.InferOutput<typeof AvailabilityTypeSchema>

export const MediaSetSchema = v.pipe(v.string(), v.metadata({ ref: 'media_set' }))

export type MediaSet = v.InferOutput<typeof MediaSetSchema>

export const RevocationStatusSchema = v.pipe(v.string(), v.metadata({ ref: 'revocation_status' }))

export type RevocationStatus = v.InferOutput<typeof RevocationStatusSchema>

export const ScheduledTimeSchema = v.pipe(
  v.partial(
    v.strictObject({
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'scheduled_time' }),
)

export type ScheduledTime = v.InferOutput<typeof ScheduledTimeSchema>

export const StatusSchema = v.pipe(v.string(), v.metadata({ ref: 'status' }))

export type Status = v.InferOutput<typeof StatusSchema>

export const AvailabilitySchema = v.pipe(
  v.strictObject({
    accurate_programme_time: v.optional(DateRangeSchema),
    actual_start: v.optional(ActualStartSchema),
    'availability-debug': v.optional(AvailabilityDebugSchema),
    availability_of: v.optional(v.array(AvailabilityOfSchema)),
    availability_type: AvailabilityTypeSchema,
    media_availability_time: v.optional(DateRangeSchema),
    media_set: v.optional(v.array(MediaSetSchema)),
    revocation_status: v.optional(RevocationStatusSchema),
    scheduled_time: v.optional(ScheduledTimeSchema),
    status: StatusSchema,
  }),
  v.metadata({ ref: 'availability' }),
)

export type Availability = v.InferOutput<typeof AvailabilitySchema>

export const AvailabilityMixinSchema = v.pipe(
  v.partial(
    v.strictObject({
      availability: v.array(
        v.strictObject({
          status: StatusSchema,
          version_types: v.strictObject({
            version_type: v.pipe(
              v.array(
                v.strictObject({
                  end: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  id: v.optional(v.string()),
                  start: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  version_type: v.pipe(
                    v.array(
                      v.partial(
                        v.strictObject({
                          availability: v.array(
                            v.strictObject({
                              status: StatusSchema,
                              version_types: v.strictObject({
                                version_type: v.pipe(
                                  v.array(
                                    v.strictObject({
                                      end: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                      ),
                                      id: v.optional(v.string()),
                                      start: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                      ),
                                      version_type: v.pipe(
                                        v.array(
                                          v.partial(
                                            v.strictObject({
                                              end: v.pipe(
                                                v.string(),
                                                v.regex(
                                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                ),
                                              ),
                                              id: v.string(),
                                              start: v.pipe(
                                                v.string(),
                                                v.regex(
                                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                ),
                                              ),
                                            }),
                                          ),
                                        ),
                                        v.minLength(1),
                                      ),
                                    }),
                                  ),
                                  v.minLength(1),
                                ),
                              }),
                            }),
                          ),
                          end: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          id: v.string(),
                          start: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.minLength(1),
                  ),
                }),
              ),
              v.minLength(1),
            ),
          }),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'availability_mixin' }),
)

export type AvailabilityMixin = v.InferOutput<typeof AvailabilityMixinSchema>

export const AvailableMediaSetsSchema = v.pipe(
  v.partial(
    v.strictObject({
      media_sets: v.strictObject({
        media_set: v.pipe(
          v.array(
            v.partial(
              v.strictObject({
                '#text': v.string(),
                media_sets: v.strictObject({
                  media_set: v.pipe(
                    v.array(v.partial(v.strictObject({ '#text': v.string() }))),
                    v.minLength(1),
                  ),
                }),
              }),
            ),
          ),
          v.minLength(1),
        ),
      }),
    }),
  ),
  v.metadata({ ref: 'available_media_sets' }),
)

export type AvailableMediaSets = v.InferOutput<typeof AvailableMediaSetsSchema>

export const AvailableVersionsMediaSetsSchema = v.pipe(
  v.partial(
    v.strictObject({
      media_sets: v.strictObject({
        media_set: v.pipe(
          v.array(
            v.strictObject({
              actual_start: v.optional(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              name: v.string(),
              territories: v.optional(
                v.partial(
                  v.strictObject({
                    media_sets: v.strictObject({
                      media_set: v.pipe(
                        v.array(
                          v.strictObject({
                            actual_start: v.optional(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            name: v.string(),
                            territories: v.optional(
                              v.partial(v.strictObject({ territory: v.array(v.string()) })),
                            ),
                          }),
                        ),
                        v.minLength(1),
                      ),
                    }),
                    territory: v.array(v.string()),
                  }),
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    }),
  ),
  v.metadata({ ref: 'available_versions_media_sets' }),
)

export type AvailableVersionsMediaSets = v.InferOutput<typeof AvailableVersionsMediaSetsSchema>

export const AvailableMixinsSchema = v.pipe(
  v.strictObject({
    availabilities: v.strictObject({
      availabilities: v.strictObject({
        availability: v.pipe(
          v.array(
            v.strictObject({
              accurate_end: v.optional(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              accurate_start: v.optional(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              available_versions_media_sets: AvailableVersionsMediaSetsSchema,
              media_availability_end: v.optional(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              media_availability_start: v.optional(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              payment_type: v.optional(v.string()),
              scheduled_end: v.optional(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              scheduled_start: v.optional(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              status: v.optional(v.string()),
              type: v.optional(v.string()),
            }),
          ),
          v.minLength(1),
        ),
        type: v.optional(v.string()),
      }),
      availability: v.pipe(
        v.array(
          v.strictObject({
            accurate_end: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            accurate_start: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            available_versions_media_sets: AvailableVersionsMediaSetsSchema,
            media_availability_end: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            media_availability_start: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            payment_type: v.optional(v.string()),
            scheduled_end: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            scheduled_start: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            status: v.optional(v.string()),
            type: v.optional(v.string()),
          }),
        ),
        v.minLength(1),
      ),
      type: v.optional(v.string()),
    }),
  }),
  v.metadata({ ref: 'available_mixins' }),
)

export type AvailableMixins = v.InferOutput<typeof AvailableMixinsSchema>

export const WarningItemsSchema = v.pipe(
  v.partial(
    v.strictObject({
      warning: v.array(
        v.partial(
          v.strictObject({
            '#text': v.string(),
            short_description: v.string(),
            warning: v.array(
              v.partial(
                v.strictObject({
                  '#text': v.string(),
                  short_description: v.string(),
                  warning_code: v.string(),
                }),
              ),
            ),
            warning_code: v.string(),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'warning_items' }),
)

export type WarningItems = v.InferOutput<typeof WarningItemsSchema>

export const WarningTextsSchema = v.pipe(
  v.partial(
    v.strictObject({
      warning_text: v.array(
        v.partial(
          v.strictObject({
            '#text': v.string(),
            length: v.string(),
            warning_text: v.array(
              v.partial(v.strictObject({ '#text': v.string(), length: v.string() })),
            ),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'warning_texts' }),
)

export type WarningTexts = v.InferOutput<typeof WarningTextsSchema>

export const GuidanceWarningsSchema = v.pipe(
  v.partial(
    v.strictObject({
      warnings: v.partial(
        v.strictObject({
          warning_items: WarningItemsSchema,
          warning_texts: WarningTextsSchema,
          warnings: v.partial(
            v.strictObject({
              warning_items: WarningItemsSchema,
              warning_texts: WarningTextsSchema,
            }),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'guidance_warnings' }),
)

export type GuidanceWarnings = v.InferOutput<typeof GuidanceWarningsSchema>

export const AvailableVersionsElementSchema = v.pipe(
  v.partial(
    v.strictObject({
      version: v.array(
        v.strictObject({
          available_mixins: v.optional(AvailableMixinsSchema),
          competition_warning: v.optional(v.boolean()),
          duration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
              ),
            ),
          ),
          guidance_warnings: v.optional(GuidanceWarningsSchema),
          pid: v.optional(PidSchema),
          types: v.pipe(
            v.array(v.partial(v.strictObject({ type: v.array(v.string()) }))),
            v.minLength(1),
          ),
          version: v.optional(
            v.array(
              v.strictObject({
                available_mixins: v.optional(AvailableMixinsSchema),
                competition_warning: v.optional(v.boolean()),
                duration: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
                    ),
                  ),
                ),
                guidance_warnings: v.optional(GuidanceWarningsSchema),
                pid: v.optional(PidSchema),
                types: v.pipe(
                  v.array(v.partial(v.strictObject({ type: v.array(v.string()) }))),
                  v.minLength(1),
                ),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'available_versions_element' }),
)

export type AvailableVersionsElement = v.InferOutput<typeof AvailableVersionsElementSchema>

export const AvailableSimulcastsSchema = v.pipe(
  v.strictObject({
    available: v.pipe(v.number(), v.integer()),
    available_versions_element: AvailableVersionsElementSchema,
  }),
  v.metadata({ ref: 'available_simulcasts' }),
)

export type AvailableSimulcasts = v.InferOutput<typeof AvailableSimulcastsSchema>

export const AvailableVersionsSchema = v.pipe(
  v.strictObject({
    available: v.pipe(v.number(), v.integer()),
    available_versions_element: AvailableVersionsElementSchema,
  }),
  v.metadata({ ref: 'available_versions' }),
)

export type AvailableVersions = v.InferOutput<typeof AvailableVersionsSchema>

export const AvailableWebcastsSchema = v.pipe(
  v.strictObject({
    available: v.pipe(v.number(), v.integer()),
    available_versions_element: AvailableVersionsElementSchema,
  }),
  v.metadata({ ref: 'available_webcasts' }),
)

export type AvailableWebcasts = v.InferOutput<typeof AvailableWebcastsSchema>

export const ContributionsMixinContributorNameSchema = v.pipe(
  v.strictObject({
    name: v.strictObject({
      family: v.optional(v.string()),
      given: v.optional(v.string()),
      name: v.partial(
        v.strictObject({
          family: v.string(),
          given: v.string(),
          presentation: v.string(),
          title: v.string(),
        }),
      ),
      presentation: v.optional(v.string()),
      title: v.optional(v.string()),
    }),
  }),
  v.metadata({ ref: 'contributions_mixin_contributor_name' }),
)

export type ContributionsMixinContributorName = v.InferOutput<
  typeof ContributionsMixinContributorNameSchema
>

export const TypeSchema = v.pipe(v.string(), v.metadata({ ref: 'type' }))

export type Type = v.InferOutput<typeof TypeSchema>

export const ContributionsMixinContributorSchema = v.pipe(
  v.strictObject({
    contributor: v.strictObject({
      contributions_mixin_contributor_name: v.optional(ContributionsMixinContributorNameSchema),
      contributor: v.partial(
        v.strictObject({
          contributions_mixin_contributor_name: ContributionsMixinContributorNameSchema,
          href: v.string(),
          type: TypeSchema,
        }),
      ),
      href: v.optional(v.string()),
      type: v.optional(TypeSchema),
    }),
  }),
  v.metadata({ ref: 'contributions_mixin_contributor' }),
)

export type ContributionsMixinContributor = v.InferOutput<
  typeof ContributionsMixinContributorSchema
>

export const ContributionsMixinContributionSchema = v.pipe(
  v.strictObject({
    contribution: v.strictObject({
      character_name: v.optional(v.string()),
      contribution: v.partial(
        v.strictObject({
          character_name: v.string(),
          contributions_mixin_contributor: ContributionsMixinContributorSchema,
          credit_role: v.partial(v.strictObject({ '#text': v.string(), id: v.string() })),
        }),
      ),
      contributions_mixin_contributor: v.optional(ContributionsMixinContributorSchema),
      credit_role: v.optional(v.partial(v.strictObject({ '#text': v.string(), id: v.string() }))),
    }),
  }),
  v.metadata({ ref: 'contributions_mixin_contribution' }),
)

export type ContributionsMixinContribution = v.InferOutput<
  typeof ContributionsMixinContributionSchema
>

export const ContributionsMixinSchema = v.pipe(
  v.strictObject({
    contributions: v.strictObject({
      contributions: v.partial(
        v.strictObject({
          contributions_mixin_contribution: v.array(ContributionsMixinContributionSchema),
          href: v.string(),
        }),
      ),
      contributions_mixin_contribution: v.optional(v.array(ContributionsMixinContributionSchema)),
      href: v.optional(v.string()),
    }),
  }),
  v.metadata({ ref: 'contributions_mixin' }),
)

export type ContributionsMixin = v.InferOutput<typeof ContributionsMixinSchema>

export const EmbargoedSchema = v.pipe(
  v.picklist(['true', 'false']),
  v.metadata({ ref: 'embargoed' }),
)

export type Embargoed = v.InferOutput<typeof EmbargoedSchema>

export const ExpectedChildCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'expected_child_count' }),
)

export type ExpectedChildCount = v.InferOutput<typeof ExpectedChildCountSchema>

export const GenreSchema = v.pipe(
  v.partial(v.strictObject({ '#text': v.string(), id: v.string(), type: v.string() })),
  v.metadata({ ref: 'genre' }),
)

export type Genre = v.InferOutput<typeof GenreSchema>

export const GenreGroupSchema = v.pipe(
  v.strictObject({
    genres: v.partial(v.strictObject({ genre: v.array(GenreSchema) })),
    id: v.optional(v.string()),
    type: v.optional(v.string()),
  }),
  v.metadata({ ref: 'genre_group' }),
)

export type GenreGroup = v.InferOutput<typeof GenreGroupSchema>

export const GenreGroupingsTypeSchema = v.pipe(
  v.partial(v.strictObject({ genre_group: v.array(GenreGroupSchema) })),
  v.metadata({ ref: 'genreGroupingsType' }),
)

export type GenreGroupingsType = v.InferOutput<typeof GenreGroupingsTypeSchema>

export const IdentifierSchema = v.pipe(
  v.partial(v.strictObject({ '#text': v.string(), authority: v.string(), type: v.string() })),
  v.metadata({ ref: 'identifier' }),
)

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const IdentifiersSchema = v.pipe(
  v.strictObject({ identifier: v.pipe(v.array(IdentifierSchema), v.minLength(1)) }),
  v.metadata({ ref: 'identifiers' }),
)

export type Identifiers = v.InferOutput<typeof IdentifiersSchema>

export const DeprecationAttributesSchema = v.pipe(
  v.strictObject({
    deprecated: v.boolean(),
    deprecated_since: v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
    replaced_by: v.string(),
  }),
  v.metadata({ ref: 'deprecationAttributes' }),
)

export type DeprecationAttributes = v.InferOutput<typeof DeprecationAttributesSchema>

export const ImageLinkSchema = v.pipe(
  v.strictObject({
    image: v.union([
      DeprecationAttributesSchema,
      v.object({
        image: v.strictObject({ pid: v.optional(PidSchema), template_url: v.string() }),
        pid: v.optional(PidSchema),
        template_url: v.string(),
      }),
    ]),
  }),
  v.metadata({ ref: 'image_link' }),
)

export type ImageLink = v.InferOutput<typeof ImageLinkSchema>

export const ImagesMixinSchema = v.pipe(
  v.strictObject({
    images: v.partial(
      v.strictObject({
        image: v.strictObject({
          href: v.optional(v.string()),
          images: v.partial(
            v.strictObject({
              image: v.strictObject({
                href: v.optional(v.string()),
                inherited_from: v.optional(
                  v.partial(v.strictObject({ href: v.string(), result_type: v.string() })),
                ),
                template_url: v.string(),
                type: v.optional(v.string()),
              }),
            }),
          ),
          inherited_from: v.optional(
            v.partial(v.strictObject({ href: v.string(), result_type: v.string() })),
          ),
          template_url: v.string(),
          type: v.optional(v.string()),
        }),
      }),
    ),
  }),
  v.metadata({ ref: 'images_mixin' }),
)

export type ImagesMixin = v.InferOutput<typeof ImagesMixinSchema>

export const IsEmbeddableSchema = v.pipe(v.boolean(), v.metadata({ ref: 'is_embeddable' }))

export type IsEmbeddable = v.InferOutput<typeof IsEmbeddableSchema>

export const MidSchema = v.pipe(v.string(), v.metadata({ ref: 'mid' }))

export type Mid = v.InferOutput<typeof MidSchema>

export const MasterBrandLinkSchema = v.pipe(
  v.strictObject({
    master_brand: v.strictObject({
      href: v.string(),
      master_brand: v.strictObject({ href: v.string(), mid: MidSchema, result_type: v.string() }),
      mid: MidSchema,
      result_type: v.string(),
    }),
  }),
  v.metadata({ ref: 'master_brand_link' }),
)

export type MasterBrandLink = v.InferOutput<typeof MasterBrandLinkSchema>

export const PreviousNextMixinSchema = v.pipe(
  v.strictObject({
    previous_next: v.strictObject({
      next: v.optional(ReferenceSchema),
      previous: v.optional(ReferenceSchema),
      previous_next: v.partial(
        v.strictObject({ next: ReferenceSchema, previous: ReferenceSchema }),
      ),
    }),
  }),
  v.metadata({ ref: 'previous_next_mixin' }),
)

export type PreviousNextMixin = v.InferOutput<typeof PreviousNextMixinSchema>

export const FormatSchema = v.pipe(
  v.partial(v.strictObject({ '#text': v.string(), format_id: v.string() })),
  v.metadata({ ref: 'format' }),
)

export type Format = v.InferOutput<typeof FormatSchema>

export const ProgrammeFormatsSchema = v.pipe(
  v.strictObject({ format: v.pipe(v.array(FormatSchema), v.minLength(1)) }),
  v.metadata({ ref: 'programme_formats' }),
)

export type ProgrammeFormats = v.InferOutput<typeof ProgrammeFormatsSchema>

export const ProgrammeTypeSchema = v.pipe(
  v.strictObject({ value: v.string() }),
  v.metadata({ ref: 'programme_type' }),
)

export type ProgrammeType = v.InferOutput<typeof ProgrammeTypeSchema>

export const IsExternalSchema = v.pipe(v.boolean(), v.metadata({ ref: 'is_external' }))

export type IsExternal = v.InferOutput<typeof IsExternalSchema>

export const PositionSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'position' }),
)

export type Position = v.InferOutput<typeof PositionSchema>

export const LongSchema = v.pipe(v.string(), v.metadata({ ref: 'long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const MediumSchema = v.pipe(v.string(), v.metadata({ ref: 'medium' }))

export type Medium = v.InferOutput<typeof MediumSchema>

export const ShortSchema = v.pipe(v.string(), v.metadata({ ref: 'short' }))

export type Short = v.InferOutput<typeof ShortSchema>

export const SynopsesSchema = v.pipe(
  v.partial(v.strictObject({ long: LongSchema, medium: MediumSchema, short: ShortSchema })),
  v.metadata({ ref: 'synopses' }),
)

export type Synopses = v.InferOutput<typeof SynopsesSchema>

export const UriSchema = v.pipe(v.string(), v.metadata({ ref: 'uri' }))

export type Uri = v.InferOutput<typeof UriSchema>

export const RelatedLinkSchema = v.pipe(
  v.strictObject({
    availability: v.optional(
      v.partial(
        v.strictObject({
          end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    is_external: v.optional(IsExternalSchema),
    pid: PidSchema,
    position: v.optional(PositionSchema),
    synopses: v.optional(SynopsesSchema),
    title: v.optional(TitleSchema),
    type: v.optional(TypeSchema),
    uri: v.optional(UriSchema),
  }),
  v.metadata({ ref: 'related_link' }),
)

export type RelatedLink = v.InferOutput<typeof RelatedLinkSchema>

export const RelatedLinksSchema = v.pipe(
  v.partial(v.strictObject({ related_link: v.array(RelatedLinkSchema) })),
  v.metadata({ ref: 'related_links' }),
)

export type RelatedLinks = v.InferOutput<typeof RelatedLinksSchema>

export const ReleaseDateGroupSchema = v.pipe(
  v.partial(
    v.strictObject({
      release_date: v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
      release_year: v.pipe(v.string(), v.regex(/[0-9]{4}/)),
      release_year_month: v.pipe(v.string(), v.regex(/[0-9]{4}-[0-9]{2}/)),
    }),
  ),
  v.metadata({ ref: 'release_date_group' }),
)

export type ReleaseDateGroup = v.InferOutput<typeof ReleaseDateGroupSchema>

export const UpdatedTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'updated_time' }),
)

export type UpdatedTime = v.InferOutput<typeof UpdatedTimeSchema>

export const BrandSchema = v.pipe(
  v.strictObject({
    alternate_images_mixin: v.optional(AlternateImagesMixinSchema),
    availability_mixin: v.optional(AvailabilityMixinSchema),
    contributions_mixin: v.optional(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    expected_child_count: v.optional(ExpectedChildCountSchema),
    franchises: v.optional(ReferenceSchema),
    genre_groupings: v.optional(GenreGroupingsTypeSchema),
    identifiers: v.optional(IdentifiersSchema),
    image_link: v.optional(ImageLinkSchema),
    images_mixin: v.optional(ImagesMixinSchema),
    is_embeddable: v.optional(IsEmbeddableSchema),
    items_for: v.optional(ReferenceSchema),
    master_brand_link: v.optional(MasterBrandLinkSchema),
    partner: PidSchema,
    pid: PidSchema,
    previous_next_mixin: v.optional(PreviousNextMixinSchema),
    programme_formats: v.optional(ProgrammeFormatsSchema),
    programme_type: v.optional(ProgrammeTypeSchema),
    related_links: v.optional(RelatedLinksSchema),
    release_date_group: v.optional(ReleaseDateGroupSchema),
    synopses: v.optional(SynopsesSchema),
    title: v.optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: v.optional(UriSchema),
  }),
  v.metadata({ ref: 'brand' }),
)

export type Brand = v.InferOutput<typeof BrandSchema>

export const IdSchema = v.pipe(
  v.partial(v.strictObject({ '#text': v.string(), authority: v.string(), type: v.string() })),
  v.metadata({ ref: 'id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const IdsSchema = v.pipe(
  v.strictObject({ id: v.pipe(v.array(IdSchema), v.minLength(1)) }),
  v.metadata({ ref: 'ids' }),
)

export type Ids = v.InferOutput<typeof IdsSchema>

export const IsAudioDescribedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'is_audio_described' }))

export type IsAudioDescribed = v.InferOutput<typeof IsAudioDescribedSchema>

export const IsBlankedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'is_blanked' }))

export type IsBlanked = v.InferOutput<typeof IsBlankedSchema>

export const IsCriticalSchema = v.pipe(v.boolean(), v.metadata({ ref: 'is_critical' }))

export type IsCritical = v.InferOutput<typeof IsCriticalSchema>

export const IsRepeatSchema = v.pipe(v.boolean(), v.metadata({ ref: 'is_repeat' }))

export type IsRepeat = v.InferOutput<typeof IsRepeatSchema>

export const IsSimulcastSchema = v.pipe(v.boolean(), v.metadata({ ref: 'is_simulcast' }))

export type IsSimulcast = v.InferOutput<typeof IsSimulcastSchema>

export const TxTimeSchema = v.pipe(
  v.partial(
    v.strictObject({
      credits_showing: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'tx_time' }),
)

export type TxTime = v.InferOutput<typeof TxTimeSchema>

export const BroadcastSchema = v.pipe(
  v.strictObject({
    ancestor_titles: v.optional(AncestorTitlesSchema),
    ancestors_titles: v.optional(AncestorsTitlesSchema),
    broadcast_of: v.optional(v.array(PidReferenceSchema)),
    identifiers: v.optional(IdentifiersSchema),
    ids: v.optional(IdsSchema),
    image_link: v.optional(ImageLinkSchema),
    images_mixin: v.optional(ImagesMixinSchema),
    is_audio_described: v.optional(IsAudioDescribedSchema),
    is_blanked: v.optional(IsBlankedSchema),
    is_critical: v.optional(IsCriticalSchema),
    is_repeat: v.optional(IsRepeatSchema),
    is_simulcast: v.optional(IsSimulcastSchema),
    partner: PidSchema,
    pid: PidSchema,
    published_time: v.optional(BroadcastTimeSchema),
    service: v.optional(ServiceReferenceSchema),
    tx_time: v.optional(TxTimeSchema),
    updated_time: v.optional(UpdatedTimeSchema),
  }),
  v.metadata({ ref: 'broadcast' }),
)

export type Broadcast = v.InferOutput<typeof BroadcastSchema>

export const BroadcastOfSchema = PidReferenceSchema

export type BroadcastOf = v.InferOutput<typeof BroadcastOfSchema>

export const SidSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-z0-9A-Z_\.\-]+/)),
  v.metadata({ ref: 'sid' }),
)

export type Sid = v.InferOutput<typeof SidSchema>

export const BroadcasterSchema = v.pipe(
  v.strictObject({ href: v.string(), result_type: v.string(), sid: SidSchema }),
  v.metadata({ ref: 'broadcaster' }),
)

export type Broadcaster = v.InferOutput<typeof BroadcasterSchema>

export const CaptionSchema = v.pipe(v.string(), v.metadata({ ref: 'caption' }))

export type Caption = v.InferOutput<typeof CaptionSchema>

export const CatalogueNumberSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'catalogue_number' }),
)

export type CatalogueNumber = v.InferOutput<typeof CatalogueNumberSchema>

export const MusicCodeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8)),
  v.metadata({ ref: 'music_code' }),
)

export type MusicCode = v.InferOutput<typeof MusicCodeSchema>

export const OffsetInSchema = v.pipe(
  v.strictObject({
    href: v.string(),
    offset: v.optional(v.pipe(v.number(), v.integer())),
    position: v.optional(v.number()),
    programme: PidSchema,
    version: PidSchema,
  }),
  v.metadata({ ref: 'offset_in' }),
)

export type OffsetIn = v.InferOutput<typeof OffsetInSchema>

export const OffsetsSchema = v.pipe(
  v.partial(v.strictObject({ offset_in: v.array(OffsetInSchema) })),
  v.metadata({ ref: 'offsets' }),
)

export type Offsets = v.InferOutput<typeof OffsetsSchema>

export const PlayedInLinksSchema = v.pipe(
  v.partial(
    v.strictObject({
      played_in: v.partial(
        v.strictObject({
          href: v.string(),
          played_in: v.partial(v.strictObject({ href: v.string(), result_type: v.string() })),
          result_type: v.string(),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'played_in_links' }),
)

export type PlayedInLinks = v.InferOutput<typeof PlayedInLinksSchema>

export const PlayEventSchema = v.pipe(
  v.strictObject({
    offset: v.optional(v.pipe(v.number(), v.integer())),
    pid: PidSchema,
    played_in_links: v.optional(v.array(PlayedInLinksSchema)),
    position: v.optional(v.number()),
    synopses: v.optional(SynopsesSchema),
    title: v.optional(v.string()),
  }),
  v.metadata({ ref: 'play_event' }),
)

export type PlayEvent = v.InferOutput<typeof PlayEventSchema>

export const PlayEventsSchema = v.pipe(
  v.partial(v.strictObject({ play_event: v.array(PlayEventSchema) })),
  v.metadata({ ref: 'play_events' }),
)

export type PlayEvents = v.InferOutput<typeof PlayEventsSchema>

export const PublisherSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'publisher' }),
)

export type Publisher = v.InferOutput<typeof PublisherSchema>

export const RecordLabelSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'record_label' }),
)

export type RecordLabel = v.InferOutput<typeof RecordLabelSchema>

export const RecordingDateSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(10)),
  v.metadata({ ref: 'recording_date' }),
)

export type RecordingDate = v.InferOutput<typeof RecordingDateSchema>

export const ReleaseTitleSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'release_title' }),
)

export type ReleaseTitle = v.InferOutput<typeof ReleaseTitleSchema>

export const SnippetUrlSchema = v.pipe(v.string(), v.metadata({ ref: 'snippet_url' }))

export type SnippetUrl = v.InferOutput<typeof SnippetUrlSchema>

export const SourceMediaSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'source_media' }),
)

export type SourceMedia = v.InferOutput<typeof SourceMediaSchema>

export const TrackNumberSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8)),
  v.metadata({ ref: 'track_number' }),
)

export type TrackNumber = v.InferOutput<typeof TrackNumberSchema>

export const TrackSideSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8)),
  v.metadata({ ref: 'track_side' }),
)

export type TrackSide = v.InferOutput<typeof TrackSideSchema>

export const ItemSchema = v.pipe(
  v.strictObject({
    catalogue_number: v.optional(CatalogueNumberSchema),
    contributions_mixin: v.optional(ContributionsMixinSchema),
    duration: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    identifiers: v.optional(IdentifiersSchema),
    ids: v.optional(IdsSchema),
    images_mixin: v.optional(ImagesMixinSchema),
    item_of: v.optional(ReferenceSchema),
    music_code: v.optional(MusicCodeSchema),
    offsets: v.optional(OffsetsSchema),
    partner: PidSchema,
    pid: PidSchema,
    play_events: v.optional(PlayEventsSchema),
    publisher: v.optional(PublisherSchema),
    record_label: v.optional(RecordLabelSchema),
    recording_date: v.optional(RecordingDateSchema),
    release_title: v.optional(ReleaseTitleSchema),
    snippet_url: v.optional(SnippetUrlSchema),
    source_media: v.optional(SourceMediaSchema),
    synopses: v.optional(SynopsesSchema),
    title: v.optional(TitleSchema),
    track_number: v.optional(TrackNumberSchema),
    track_side: v.optional(TrackSideSchema),
    type: v.optional(v.string()),
    updated_time: v.optional(UpdatedTimeSchema),
  }),
  v.metadata({ ref: 'item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const ChapterSchema = ItemSchema

export type Chapter = v.InferOutput<typeof ChapterSchema>

export const DeprecatedReferenceElementSchema = v.pipe(
  v.intersect([ReferenceAttributesSchema, DeprecationAttributesSchema]),
  v.metadata({ ref: 'deprecatedReferenceElement' }),
)

export type DeprecatedReferenceElement = v.InferOutput<typeof DeprecatedReferenceElementSchema>

export const GenreGroupsTypeSchema = v.pipe(
  v.intersect([
    DeprecatedReferenceElementSchema,
    v.partial(v.looseObject({ genre_group: v.array(GenreGroupSchema) })),
  ]),
  v.metadata({ ref: 'genreGroupsType' }),
)

export type GenreGroupsType = v.InferOutput<typeof GenreGroupsTypeSchema>

export const MediaTypeSchema = v.pipe(
  v.picklist(['Video', 'Audio']),
  v.metadata({ ref: 'media_type' }),
)

export type MediaType = v.InferOutput<typeof MediaTypeSchema>

export const OriginalVersionDurationSchema = v.pipe(
  v.partial(
    v.strictObject({
      version: v.strictObject({
        duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
            ),
          ),
        ),
        href: v.string(),
        pid: PidSchema,
        version: v.optional(
          v.strictObject({
            duration: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
                ),
              ),
            ),
            href: v.string(),
            pid: PidSchema,
          }),
        ),
      }),
    }),
  ),
  v.metadata({ ref: 'original_version_duration' }),
)

export type OriginalVersionDuration = v.InferOutput<typeof OriginalVersionDurationSchema>

export const VersionAvailabilitySchema = v.pipe(
  v.strictObject({
    availability: v.strictObject({
      availability: v.strictObject({
        availability_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        availability_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        available_media_sets: AvailableMediaSetsSchema,
        status: v.optional(v.string()),
      }),
      availability_end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      availability_start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      available_media_sets: AvailableMediaSetsSchema,
      status: v.optional(v.string()),
    }),
  }),
  v.metadata({ ref: 'version_availability' }),
)

export type VersionAvailability = v.InferOutput<typeof VersionAvailabilitySchema>

export const VersionAvailabilityMixinSchema = v.pipe(
  v.partial(
    v.strictObject({
      version: v.array(
        v.strictObject({
          availabilities: v.optional(
            v.array(
              v.strictObject({
                version_availability: v.pipe(v.array(VersionAvailabilitySchema), v.minLength(1)),
              }),
            ),
          ),
          competition_warning: v.optional(v.string()),
          duration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
              ),
            ),
          ),
          guidance_warnings: v.optional(GuidanceWarningsSchema),
          pid: v.optional(PidSchema),
          types: v.pipe(
            v.array(v.partial(v.strictObject({ type: v.array(v.string()) }))),
            v.minLength(1),
          ),
          version: v.optional(
            v.array(
              v.strictObject({
                availabilities: v.optional(
                  v.array(
                    v.strictObject({
                      version_availability: v.pipe(
                        v.array(VersionAvailabilitySchema),
                        v.minLength(1),
                      ),
                    }),
                  ),
                ),
                competition_warning: v.optional(v.string()),
                duration: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
                    ),
                  ),
                ),
                guidance_warnings: v.optional(GuidanceWarningsSchema),
                pid: v.optional(PidSchema),
                types: v.pipe(
                  v.array(v.partial(v.strictObject({ type: v.array(v.string()) }))),
                  v.minLength(1),
                ),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'version_availability_mixin' }),
)

export type VersionAvailabilityMixin = v.InferOutput<typeof VersionAvailabilityMixinSchema>

export const VersionsSchema = v.pipe(
  v.strictObject({
    available: v.pipe(v.number(), v.integer()),
    version_availability_mixin: VersionAvailabilityMixinSchema,
  }),
  v.metadata({ ref: 'versions' }),
)

export type Versions = v.InferOutput<typeof VersionsSchema>

export const VersionsMixinSchema = v.pipe(
  v.partial(
    v.strictObject({
      available_simulcasts: AvailableSimulcastsSchema,
      available_versions: AvailableVersionsSchema,
      available_webcasts: AvailableWebcastsSchema,
      versions: v.array(VersionsSchema),
    }),
  ),
  v.metadata({ ref: 'versions_mixin' }),
)

export type VersionsMixin = v.InferOutput<typeof VersionsMixinSchema>

export const ClipSchema = v.pipe(
  v.strictObject({
    advertising_allowed: AdvertisingAllowedSchema,
    alternate_images_mixin: v.optional(AlternateImagesMixinSchema),
    ancestor_titles: v.optional(AncestorTitlesSchema),
    ancestors: v.optional(ReferenceSchema),
    ancestors_titles: v.optional(AncestorsTitlesSchema),
    availability_mixin: v.optional(AvailabilityMixinSchema),
    caption: v.optional(CaptionSchema),
    clip_of: v.optional(PidReferenceSchema),
    contributions_mixin: v.optional(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    genre_groupings: v.optional(GenreGroupingsTypeSchema),
    genre_groups: v.optional(GenreGroupsTypeSchema),
    identifiers: v.optional(IdentifiersSchema),
    image_link: v.optional(ImageLinkSchema),
    images_mixin: v.optional(ImagesMixinSchema),
    is_embeddable: v.optional(IsEmbeddableSchema),
    items_for: v.optional(ReferenceSchema),
    master_brand_link: v.optional(MasterBrandLinkSchema),
    media_type: v.optional(MediaTypeSchema),
    original_version_duration: v.optional(OriginalVersionDurationSchema),
    partner: PidSchema,
    pid: PidSchema,
    previous_next_mixin: v.optional(PreviousNextMixinSchema),
    programme_formats: v.optional(ProgrammeFormatsSchema),
    related_links: v.optional(RelatedLinksSchema),
    release_date_group: v.optional(ReleaseDateGroupSchema),
    synopses: v.optional(SynopsesSchema),
    title: v.optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: v.optional(UriSchema),
    versions_mixin: v.optional(VersionsMixinSchema),
  }),
  v.metadata({ ref: 'clip' }),
)

export type Clip = v.InferOutput<typeof ClipSchema>

export const ClipOfSchema = PidReferenceSchema

export type ClipOf = v.InferOutput<typeof ClipOfSchema>

export const CodeSchema = v.pipe(v.string(), v.metadata({ ref: 'code' }))

export type Code = v.InferOutput<typeof CodeSchema>

export const ForProgrammeSchema = v.pipe(
  v.partial(v.strictObject({ href: v.string() })),
  v.metadata({ ref: 'for_programme' }),
)

export type ForProgramme = v.InferOutput<typeof ForProgrammeSchema>

export const ForProgrammesSchema = v.pipe(
  v.partial(v.strictObject({ for_programme: v.array(ForProgrammeSchema) })),
  v.metadata({ ref: 'for_programmes' }),
)

export type ForProgrammes = v.InferOutput<typeof ForProgrammesSchema>

export const ScheduledSchema = v.pipe(
  v.partial(
    v.strictObject({
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'scheduled' }),
)

export type Scheduled = v.InferOutput<typeof ScheduledSchema>

export const UrlKeySchema = v.pipe(v.string(), v.metadata({ ref: 'url_key' }))

export type UrlKey = v.InferOutput<typeof UrlKeySchema>

export const GroupBodySchema = v.pipe(
  v.strictObject({
    alternate_images_mixin: v.optional(AlternateImagesMixinSchema),
    embargoed: EmbargoedSchema,
    for_programmes: v.optional(ForProgrammesSchema),
    identifiers: v.optional(IdentifiersSchema),
    ids: v.optional(IdsSchema),
    images_mixin: v.optional(ImagesMixinSchema),
    master_brand_link: v.optional(MasterBrandLinkSchema),
    partner: PidSchema,
    pid: PidSchema,
    related_links: v.optional(RelatedLinksSchema),
    scheduled: v.optional(ScheduledSchema),
    synopses: v.optional(SynopsesSchema),
    title: v.optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    url_key: v.optional(UrlKeySchema),
  }),
  v.metadata({ ref: 'group-body' }),
)

export type GroupBody = v.InferOutput<typeof GroupBodySchema>

export const CollectionSchema = GroupBodySchema

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CompetitionWarningSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'competition_warning' }),
)

export type CompetitionWarning = v.InferOutput<typeof CompetitionWarningSchema>

export const ContextSchema = v.pipe(
  v.strictObject({
    cascades_to_descendants: v.optional(v.boolean()),
    href: v.optional(v.string()),
    pid: PidSchema,
    result_type: v.string(),
  }),
  v.metadata({ ref: 'context' }),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const ContributorNameSchema = v.pipe(
  v.strictObject({
    name: v.strictObject({
      family: v.optional(v.string()),
      given: v.optional(v.string()),
      lang: v.optional(v.string()),
      name: v.partial(
        v.strictObject({
          family: v.string(),
          given: v.string(),
          lang: v.string(),
          presentation: v.string(),
          title: v.string(),
        }),
      ),
      presentation: v.optional(v.string()),
      title: v.optional(v.string()),
    }),
  }),
  v.metadata({ ref: 'contributor_name' }),
)

export type ContributorName = v.InferOutput<typeof ContributorNameSchema>

export const ContributorToSchema = v.pipe(
  v.strictObject({ href: v.string(), result_type: v.string() }),
  v.metadata({ ref: 'contributor_to' }),
)

export type ContributorTo = v.InferOutput<typeof ContributorToSchema>

export const DisambiguationSchema = v.pipe(v.string(), v.metadata({ ref: 'disambiguation' }))

export type Disambiguation = v.InferOutput<typeof DisambiguationSchema>

export const ContributorSchema = v.pipe(
  v.strictObject({
    contributor_name: v.optional(ContributorNameSchema),
    contributor_to: v.optional(v.array(ContributorToSchema)),
    disambiguation: v.optional(DisambiguationSchema),
    href: v.optional(v.string()),
    identifiers: v.optional(IdentifiersSchema),
    ids: v.optional(IdsSchema),
    partner: PidSchema,
    pid: PidSchema,
    type: v.optional(TypeSchema),
  }),
  v.metadata({ ref: 'contributor' }),
)

export type Contributor = v.InferOutput<typeof ContributorSchema>

export const CreditsTimeSchema = v.pipe(
  v.partial(
    v.strictObject({
      squeeze_end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      squeeze_start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'credits_time' }),
)

export type CreditsTime = v.InferOutput<typeof CreditsTimeSchema>

export const DatumSchema = v.pipe(v.string(), v.metadata({ ref: 'datum' }))

export type Datum = v.InferOutput<typeof DatumSchema>

export const DataSchema = v.pipe(
  v.partial(v.strictObject({ datum: DatumSchema })),
  v.metadata({ ref: 'data' }),
)

export type Data = v.InferOutput<typeof DataSchema>

export const DateRange2Schema = DateRangeSchema

export type DateRange2 = v.InferOutput<typeof DateRange2Schema>

export const DependencyOnSchema = v.pipe(
  v.partial(v.strictObject({ filter: v.string(), value: v.string() })),
  v.metadata({ ref: 'dependency_on' }),
)

export type DependencyOn = v.InferOutput<typeof DependencyOnSchema>

export const DeprecatedSchema = v.pipe(
  v.strictObject({
    deprecated_since: v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
    name: v.string(),
    replaced_by: v.optional(v.string()),
    replacement_type: v.optional(v.string()),
    type: v.string(),
  }),
  v.metadata({ ref: 'deprecated' }),
)

export type Deprecated = v.InferOutput<typeof DeprecatedSchema>

export const DeprecationsSchema = v.pipe(
  v.partial(v.strictObject({ deprecated: v.array(DeprecatedSchema) })),
  v.metadata({ ref: 'deprecations' }),
)

export type Deprecations = v.InferOutput<typeof DeprecationsSchema>

export const DescriptionSchema = v.pipe(v.string(), v.metadata({ ref: 'description' }))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const DimensionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      height: v.pipe(v.number(), v.integer()),
      width: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'dimensions' }),
)

export type Dimensions = v.InferOutput<typeof DimensionsSchema>

export const EndSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'end' }),
)

export type End = v.InferOutput<typeof EndSchema>

export const EndTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'end_time' }),
)

export type EndTime = v.InferOutput<typeof EndTimeSchema>

export const HasGuidanceSchema = v.pipe(v.boolean(), v.metadata({ ref: 'has_guidance' }))

export type HasGuidance = v.InferOutput<typeof HasGuidanceSchema>

export const IsStackedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'is_stacked' }))

export type IsStacked = v.InferOutput<typeof IsStackedSchema>

export const EpisodeSchema = v.pipe(
  v.strictObject({
    advertising_allowed: AdvertisingAllowedSchema,
    alternate_images_mixin: v.optional(AlternateImagesMixinSchema),
    ancestor_titles: v.optional(AncestorTitlesSchema),
    ancestors: v.optional(ReferenceSchema),
    ancestors_titles: v.optional(AncestorsTitlesSchema),
    availability_mixin: v.optional(AvailabilityMixinSchema),
    contributions_mixin: v.optional(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    episode_of: v.optional(PidReferenceSchema),
    genre_groupings: v.optional(GenreGroupingsTypeSchema),
    genre_groups: v.optional(GenreGroupsTypeSchema),
    has_guidance: v.optional(HasGuidanceSchema),
    identifiers: v.optional(IdentifiersSchema),
    image_link: v.optional(ImageLinkSchema),
    images_mixin: v.optional(ImagesMixinSchema),
    is_embeddable: v.optional(IsEmbeddableSchema),
    is_stacked: v.optional(IsStackedSchema),
    items_for: v.optional(ReferenceSchema),
    master_brand_link: v.optional(MasterBrandLinkSchema),
    media_type: v.optional(MediaTypeSchema),
    original_version_duration: v.optional(OriginalVersionDurationSchema),
    partner: PidSchema,
    pid: PidSchema,
    presentation_title: v.optional(PresentationTitleSchema),
    previous_next_mixin: v.optional(PreviousNextMixinSchema),
    programme_formats: v.optional(ProgrammeFormatsSchema),
    programme_type: v.optional(ProgrammeTypeSchema),
    related_links: v.optional(RelatedLinksSchema),
    release_date_group: v.optional(ReleaseDateGroupSchema),
    synopses: v.optional(SynopsesSchema),
    title: v.optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: v.optional(UriSchema),
    versions_mixin: v.optional(VersionsMixinSchema),
  }),
  v.metadata({ ref: 'episode' }),
)

export type Episode = v.InferOutput<typeof EpisodeSchema>

export const EpisodeOfSchema = PidReferenceSchema

export type EpisodeOf = v.InferOutput<typeof EpisodeOfSchema>

export const ErrorNameSchema = v.pipe(v.string(), v.metadata({ ref: 'error-name' }))

export type ErrorName = v.InferOutput<typeof ErrorNameSchema>

export const ExprSchema = v.pipe(v.string(), v.metadata({ ref: 'expr' }))

export type Expr = v.InferOutput<typeof ExprSchema>

export const FormatStringSchema = v.pipe(v.string(), v.metadata({ ref: 'format-string' }))

export type FormatString = v.InferOutput<typeof FormatStringSchema>

export const MessageSchema = v.pipe(v.string(), v.metadata({ ref: 'message' }))

export type Message = v.InferOutput<typeof MessageSchema>

export const RetryableSchema = v.pipe(v.boolean(), v.metadata({ ref: 'retryable' }))

export type Retryable = v.InferOutput<typeof RetryableSchema>

export const XqueryVersionSchema = v.pipe(
  v.pipe(
    v.picklist(['1.0-ml', '0.9-ml', '1.0', 'XSLT']),
    v.description('The XQuery language version.'),
  ),
  v.metadata({ ref: 'xquery-version' }),
)

export type XqueryVersion = v.InferOutput<typeof XqueryVersionSchema>

export const ErrorSchema = v.pipe(
  v.strictObject({
    code: CodeSchema,
    data: DataSchema,
    'error-name': ErrorNameSchema,
    expr: ExprSchema,
    'format-string': FormatStringSchema,
    message: MessageSchema,
    retryable: RetryableSchema,
    'xquery-version': XqueryVersionSchema,
  }),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorsSchema = v.pipe(
  v.partial(v.strictObject({ error: ErrorSchema })),
  v.metadata({ ref: 'errors' }),
)

export type Errors = v.InferOutput<typeof ErrorsSchema>

export const ReleaseStatusTypeSchema = v.pipe(
  v.picklist(['alpha', 'beta', 'supported', 'deprecated']),
  v.metadata({ ref: 'release_status_type' }),
)

export type ReleaseStatusType = v.InferOutput<typeof ReleaseStatusTypeSchema>

export const OptionSchema = v.pipe(
  v.strictObject({
    href: v.optional(v.string()),
    release_status: v.optional(ReleaseStatusTypeSchema),
    title: v.string(),
    value: v.string(),
  }),
  v.metadata({ ref: 'option' }),
)

export type Option = v.InferOutput<typeof OptionSchema>

export const ProhibitsSchema = v.pipe(
  v.partial(
    v.strictObject({
      filter: v.array(v.strictObject({ name: v.string() })),
      mixin: v.array(
        v.strictObject({
          filter: v.optional(v.array(v.strictObject({ name: v.string() }))),
          mixin: v.optional(v.array(v.strictObject({ name: v.string() }))),
          name: v.string(),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'prohibits' }),
)

export type Prohibits = v.InferOutput<typeof ProhibitsSchema>

export const FilterSchema = v.pipe(
  v.strictObject({
    default: v.optional(v.string()),
    depends_on: v.optional(v.string()),
    deprecated: v.optional(v.boolean()),
    deprecated_since: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))),
    guaranteed_until: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))),
    max_value: v.optional(v.pipe(v.number(), v.integer())),
    min_value: v.optional(v.pipe(v.number(), v.integer())),
    multiple_values: v.optional(v.boolean()),
    name: v.string(),
    option: v.optional(v.array(OptionSchema)),
    prefer: v.optional(v.string()),
    prohibits: v.optional(v.array(ProhibitsSchema)),
    release_status: v.optional(ReleaseStatusTypeSchema),
    replaced_by: v.optional(v.string()),
    required: v.optional(v.boolean()),
    title: v.string(),
    type: v.string(),
  }),
  v.metadata({ ref: 'filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const UnstableFiltersSchema = v.pipe(
  v.partial(v.strictObject({ filter: v.array(FilterSchema) })),
  v.metadata({ ref: 'unstable_filters' }),
)

export type UnstableFilters = v.InferOutput<typeof UnstableFiltersSchema>

export const FiltersSchema = v.pipe(
  v.partial(
    v.strictObject({ filter: v.array(FilterSchema), unstable_filters: UnstableFiltersSchema }),
  ),
  v.metadata({ ref: 'filters' }),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const MixinSchema = v.pipe(
  v.strictObject({
    affected_by: v.optional(v.array(AffectedBySchema)),
    dependency_on: v.optional(v.array(DependencyOnSchema)),
    depends_on: v.optional(v.string()),
    deprecated: v.optional(v.boolean()),
    deprecated_since: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))),
    guaranteed_until: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))),
    href: v.optional(v.string()),
    name: v.string(),
    prohibits: v.optional(v.array(ProhibitsSchema)),
    release_status: v.optional(ReleaseStatusTypeSchema),
    replaced_by: v.optional(v.string()),
    title: v.string(),
  }),
  v.metadata({ ref: 'mixin' }),
)

export type Mixin = v.InferOutput<typeof MixinSchema>

export const UnstableMixinsSchema = v.pipe(
  v.partial(v.strictObject({ mixin: v.array(MixinSchema) })),
  v.metadata({ ref: 'unstable_mixins' }),
)

export type UnstableMixins = v.InferOutput<typeof UnstableMixinsSchema>

export const MixinsSchema = v.pipe(
  v.partial(v.strictObject({ mixin: v.array(MixinSchema), unstable_mixins: UnstableMixinsSchema })),
  v.metadata({ ref: 'mixins' }),
)

export type Mixins = v.InferOutput<typeof MixinsSchema>

export const SortDirectionSchema = v.pipe(
  v.strictObject({ href: v.string(), is_default: v.string(), name: v.string(), value: v.string() }),
  v.metadata({ ref: 'sort_direction' }),
)

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const SortSchema = v.pipe(
  v.strictObject({
    deprecated: v.optional(v.boolean()),
    deprecated_since: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))),
    guaranteed_until: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))),
    is_default: v.optional(v.string()),
    name: v.string(),
    release_status: v.optional(ReleaseStatusTypeSchema),
    replaced_by: v.optional(v.string()),
    sort_direction: v.optional(v.array(SortDirectionSchema)),
    title: v.string(),
  }),
  v.metadata({ ref: 'sort' }),
)

export type Sort = v.InferOutput<typeof SortSchema>

export const UnstableSortsSchema = v.pipe(
  v.partial(v.strictObject({ sort: v.array(SortSchema) })),
  v.metadata({ ref: 'unstable_sorts' }),
)

export type UnstableSorts = v.InferOutput<typeof UnstableSortsSchema>

export const SortsSchema = v.pipe(
  v.partial(v.strictObject({ sort: v.array(SortSchema), unstable_sorts: UnstableSortsSchema })),
  v.metadata({ ref: 'sorts' }),
)

export type Sorts = v.InferOutput<typeof SortsSchema>

export const FeedSchema = v.pipe(
  v.strictObject({
    deprecations: v.optional(DeprecationsSchema),
    filters: v.optional(FiltersSchema),
    href: v.string(),
    mixins: v.optional(MixinsSchema),
    name: v.string(),
    rel: v.string(),
    release_status: v.optional(ReleaseStatusTypeSchema),
    sorts: v.optional(SortsSchema),
    title: v.string(),
  }),
  v.metadata({ ref: 'feed' }),
)

export type Feed = v.InferOutput<typeof FeedSchema>

export const FeedsSchema = v.pipe(
  v.partial(
    v.strictObject({
      deployment_root: v.string(),
      deprecations: DeprecationsSchema,
      feed: v.array(FeedSchema),
    }),
  ),
  v.metadata({ ref: 'feeds' }),
)

export type Feeds = v.InferOutput<typeof FeedsSchema>

export const FocusPointSchema = v.pipe(
  v.partial(
    v.strictObject({ x: v.pipe(v.number(), v.integer()), y: v.pipe(v.number(), v.integer()) }),
  ),
  v.metadata({ ref: 'focus_point' }),
)

export type FocusPoint = v.InferOutput<typeof FocusPointSchema>

export const FranchiseSchema = GroupBodySchema

export type Franchise = v.InferOutput<typeof FranchiseSchema>

export const FranchisesSchema = ReferenceSchema

export type Franchises = v.InferOutput<typeof FranchisesSchema>

export const GallerySchema = GroupBodySchema

export type Gallery = v.InferOutput<typeof GallerySchema>

export const GenreGroupingsSchema = GenreGroupingsTypeSchema

export type GenreGroupings = v.InferOutput<typeof GenreGroupingsSchema>

export const GenreGroupsSchema = GenreGroupsTypeSchema

export type GenreGroups = v.InferOutput<typeof GenreGroupsSchema>

export const HighlightSchema = ItemSchema

export type Highlight = v.InferOutput<typeof HighlightSchema>

export const SizeSchema = v.pipe(
  v.partial(v.strictObject({ units: v.string() })),
  v.metadata({ ref: 'size' }),
)

export type Size = v.InferOutput<typeof SizeSchema>

export const SourceAssetSchema = v.pipe(
  v.partial(
    v.strictObject({
      dimensions: DimensionsSchema,
      focus_point: FocusPointSchema,
      mime_type: v.string(),
      size: SizeSchema,
      uri: v.string(),
    }),
  ),
  v.metadata({ ref: 'source_asset' }),
)

export type SourceAsset = v.InferOutput<typeof SourceAssetSchema>

export const ImageSchema = v.pipe(
  v.strictObject({
    author: v.optional(v.string()),
    embargoed: EmbargoedSchema,
    identifiers: v.optional(IdentifiersSchema),
    partner: PidSchema,
    pid: PidSchema,
    shoot_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    source_asset: v.optional(SourceAssetSchema),
    synopses: v.optional(SynopsesSchema),
    template_url: v.optional(v.string()),
    title: v.optional(TitleSchema),
    type: v.optional(v.string()),
  }),
  v.metadata({ ref: 'image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const IsConcreteSchema = v.pipe(v.boolean(), v.metadata({ ref: 'is_concrete' }))

export type IsConcrete = v.InferOutput<typeof IsConcreteSchema>

export const IsDownloadableSchema = v.pipe(v.boolean(), v.metadata({ ref: 'is_downloadable' }))

export type IsDownloadable = v.InferOutput<typeof IsDownloadableSchema>

export const IsSignedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'is_signed' }))

export type IsSigned = v.InferOutput<typeof IsSignedSchema>

export const IsStreamableSchema = v.pipe(v.boolean(), v.metadata({ ref: 'is_streamable' }))

export type IsStreamable = v.InferOutput<typeof IsStreamableSchema>

export const ItemOfSchema = ReferenceSchema

export type ItemOf = v.InferOutput<typeof ItemOfSchema>

export const ItemsForSchema = ReferenceSchema

export type ItemsFor = v.InferOutput<typeof ItemsForSchema>

export const NameSchema = v.pipe(v.string(), v.metadata({ ref: 'name' }))

export type Name = v.InferOutput<typeof NameSchema>

export const MasterBrandSchema = v.pipe(
  v.strictObject({
    colour: v.optional(v.string()),
    competition_warning: v.optional(v.strictObject({ href: v.string(), pid: PidSchema })),
    ident: v.optional(v.string()),
    identifiers: v.optional(IdentifiersSchema),
    image_link: v.optional(ImageLinkSchema),
    images_mixin: v.optional(ImagesMixinSchema),
    master_brand_date_range: v.optional(
      v.partial(
        v.strictObject({
          end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    mid: MidSchema,
    name: v.optional(NameSchema),
    partner: PidSchema,
    position: v.optional(PositionSchema),
    synopses: v.optional(
      v.partial(v.strictObject({ long: LongSchema, medium: MediumSchema, short: ShortSchema })),
    ),
    title: v.optional(TitleSchema),
    url_key: v.optional(v.string()),
  }),
  v.metadata({ ref: 'master_brand' }),
)

export type MasterBrand = v.InferOutput<typeof MasterBrandSchema>

export const MediaAvailabilityTimeSchema = DateRangeSchema

export type MediaAvailabilityTime = v.InferOutput<typeof MediaAvailabilityTimeSchema>

export const MusicSchema = ItemSchema

export type Music = v.InferOutput<typeof MusicSchema>

export const NextSchema = v.pipe(v.strictObject({ href: v.string() }), v.metadata({ ref: 'next' }))

export type Next = v.InferOutput<typeof NextSchema>

export const PreviousSchema = v.pipe(
  v.strictObject({ href: v.string() }),
  v.metadata({ ref: 'previous' }),
)

export type Previous = v.InferOutput<typeof PreviousSchema>

export const PaginationSchema = v.pipe(
  v.partial(v.strictObject({ next: NextSchema, previous: PreviousSchema })),
  v.metadata({ ref: 'pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const PrioritySchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'priority' }),
)

export type Priority = v.InferOutput<typeof PrioritySchema>

export const PromotedBySchema = v.pipe(v.string(), v.metadata({ ref: 'promoted_by' }))

export type PromotedBy = v.InferOutput<typeof PromotedBySchema>

export const PromotedForSchema = v.pipe(v.string(), v.metadata({ ref: 'promoted_for' }))

export type PromotedFor = v.InferOutput<typeof PromotedForSchema>

export const StartTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'start_time' }),
)

export type StartTime = v.InferOutput<typeof StartTimeSchema>

export const UrlSchema = v.pipe(v.string(), v.metadata({ ref: 'url' }))

export type Url = v.InferOutput<typeof UrlSchema>

export const PromotionSchema = v.pipe(
  v.strictObject({
    context: v.optional(ContextSchema),
    end_time: v.optional(EndTimeSchema),
    identifiers: v.optional(IdentifiersSchema),
    partner: PidSchema,
    pid: PidSchema,
    priority: v.optional(PrioritySchema),
    promoted_by: v.optional(PromotedBySchema),
    promoted_for: v.optional(PromotedForSchema),
    promotion_of: v.optional(PidReferenceSchema),
    related_links: v.optional(RelatedLinksSchema),
    start_time: v.optional(StartTimeSchema),
    status: v.optional(StatusSchema),
    synopses: v.optional(SynopsesSchema),
    title: v.optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: v.optional(UriSchema),
    url: v.optional(UrlSchema),
  }),
  v.metadata({ ref: 'promotion' }),
)

export type Promotion = v.InferOutput<typeof PromotionSchema>

export const SeriesSchema = v.pipe(
  v.strictObject({
    alternate_images_mixin: v.optional(AlternateImagesMixinSchema),
    ancestor_titles: v.optional(AncestorTitlesSchema),
    ancestors: v.optional(ReferenceSchema),
    ancestors_titles: v.optional(AncestorsTitlesSchema),
    availability_mixin: v.optional(AvailabilityMixinSchema),
    contributions_mixin: v.optional(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    expected_child_count: v.optional(ExpectedChildCountSchema),
    genre_groupings: v.optional(GenreGroupingsTypeSchema),
    identifiers: v.optional(IdentifiersSchema),
    image_link: v.optional(ImageLinkSchema),
    images_mixin: v.optional(ImagesMixinSchema),
    is_embeddable: v.optional(IsEmbeddableSchema),
    items_for: v.optional(ReferenceSchema),
    master_brand_link: v.optional(MasterBrandLinkSchema),
    partner: PidSchema,
    pid: PidSchema,
    previous_next_mixin: v.optional(PreviousNextMixinSchema),
    programme_formats: v.optional(ProgrammeFormatsSchema),
    programme_type: v.optional(ProgrammeTypeSchema),
    related_links: v.optional(RelatedLinksSchema),
    release_date_group: v.optional(ReleaseDateGroupSchema),
    series_of: v.optional(PidReferenceSchema),
    synopses: v.optional(SynopsesSchema),
    title: v.optional(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: v.optional(UriSchema),
  }),
  v.metadata({ ref: 'series' }),
)

export type Series = v.InferOutput<typeof SeriesSchema>

export const RegionSchema = v.pipe(v.string(), v.metadata({ ref: 'region' }))

export type Region = v.InferOutput<typeof RegionSchema>

export const ServiceSchema = v.pipe(
  v.strictObject({
    date_range: v.optional(DateRangeSchema),
    description: v.optional(DescriptionSchema),
    identifiers: v.optional(IdentifiersSchema),
    ids: v.optional(IdsSchema),
    is_concrete: v.optional(IsConcreteSchema),
    is_downloadable: v.optional(IsDownloadableSchema),
    is_streamable: v.optional(IsStreamableSchema),
    master_brand_link: v.optional(MasterBrandLinkSchema),
    media_type: v.optional(MediaTypeSchema),
    name: v.optional(NameSchema),
    partner: PidSchema,
    region: v.optional(RegionSchema),
    sid: SidSchema,
    type: v.optional(TypeSchema),
    updated_time: v.optional(UpdatedTimeSchema),
  }),
  v.metadata({ ref: 'service' }),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const TypesWithIdSchema = v.pipe(
  v.strictObject({
    types: v.strictObject({
      type: v.pipe(
        v.array(
          v.strictObject({
            id: v.optional(v.string()),
            types: v.strictObject({
              type: v.pipe(v.array(v.partial(v.strictObject({ id: v.string() }))), v.minLength(1)),
            }),
          }),
        ),
        v.minLength(1),
      ),
    }),
  }),
  v.metadata({ ref: 'types_with_id' }),
)

export type TypesWithId = v.InferOutput<typeof TypesWithIdSchema>

export const VersionTypesWithIdSchema = v.pipe(
  v.strictObject({
    version_types: v.strictObject({
      version_type: v.pipe(
        v.array(
          v.strictObject({
            id: v.optional(v.string()),
            version_types: v.strictObject({
              version_type: v.pipe(
                v.array(v.partial(v.strictObject({ id: v.string() }))),
                v.minLength(1),
              ),
            }),
          }),
        ),
        v.minLength(1),
      ),
    }),
  }),
  v.metadata({ ref: 'version_types_with_id' }),
)

export type VersionTypesWithId = v.InferOutput<typeof VersionTypesWithIdSchema>

export const WarningSchema = v.pipe(
  v.partial(
    v.strictObject({
      '#text': v.string(),
      short_description: v.string(),
      warning_code: v.string(),
    }),
  ),
  v.metadata({ ref: 'warning' }),
)

export type Warning = v.InferOutput<typeof WarningSchema>

export const WarningTextSchema = v.pipe(
  v.partial(v.strictObject({ '#text': v.string(), length: v.string() })),
  v.metadata({ ref: 'warning_text' }),
)

export type WarningText = v.InferOutput<typeof WarningTextSchema>

export const WarningsSchema = v.pipe(
  v.partial(
    v.strictObject({ warning: v.array(WarningSchema), warning_text: v.array(WarningTextSchema) }),
  ),
  v.metadata({ ref: 'warnings' }),
)

export type Warnings = v.InferOutput<typeof WarningsSchema>

export const VersionGroupSchema = v.pipe(
  v.strictObject({
    version: v.strictObject({
      aspect_ratio: v.optional(v.string()),
      competition_warning: v.optional(CompetitionWarningSchema),
      duration: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
          ),
        ),
      ),
      identifiers: v.optional(IdentifiersSchema),
      ids: v.optional(IdsSchema),
      pid: PidSchema,
      types_with_id: v.optional(TypesWithIdSchema),
      updated_time: UpdatedTimeSchema,
      version: v.strictObject({
        aspect_ratio: v.optional(v.string()),
        competition_warning: v.optional(CompetitionWarningSchema),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
            ),
          ),
        ),
        identifiers: v.optional(IdentifiersSchema),
        ids: v.optional(IdsSchema),
        pid: PidSchema,
        types_with_id: v.optional(TypesWithIdSchema),
        updated_time: UpdatedTimeSchema,
        version_of: v.optional(PidReferenceSchema),
        version_types_with_id: v.optional(VersionTypesWithIdSchema),
        warnings: v.optional(WarningsSchema),
      }),
      version_of: v.optional(PidReferenceSchema),
      version_types_with_id: v.optional(VersionTypesWithIdSchema),
      warnings: v.optional(WarningsSchema),
    }),
  }),
  v.metadata({ ref: 'version_group' }),
)

export type VersionGroup = v.InferOutput<typeof VersionGroupSchema>

export const PublicationRightsSchema = v.pipe(
  v.partial(
    v.strictObject({
      '#text': v.string(),
      context: v.string(),
      platform: v.string(),
      territory: v.string(),
      transport: v.string(),
    }),
  ),
  v.metadata({ ref: 'publication_rights' }),
)

export type PublicationRights = v.InferOutput<typeof PublicationRightsSchema>

export const ScheduledPublicationRightsSchema = v.pipe(
  v.partial(v.strictObject({ publication_rights: v.array(PublicationRightsSchema) })),
  v.metadata({ ref: 'scheduled_publication_rights' }),
)

export type ScheduledPublicationRights = v.InferOutput<typeof ScheduledPublicationRightsSchema>

export const WindowSchema = v.pipe(
  v.strictObject({
    accurate_programme_time: v.optional(DateRangeSchema),
    ancestor_titles: v.optional(AncestorTitlesSchema),
    ancestors_titles: v.optional(AncestorsTitlesSchema),
    identifiers: v.optional(IdentifiersSchema),
    ids: v.optional(IdsSchema),
    image_link: v.optional(ImageLinkSchema),
    images_mixin: v.optional(ImagesMixinSchema),
    media_availability_time: v.optional(DateRangeSchema),
    partner: PidSchema,
    pid: PidSchema,
    scheduled_publication_rights: v.optional(ScheduledPublicationRightsSchema),
    scheduled_time: v.optional(ScheduledTimeSchema),
    service: v.optional(ServiceReferenceSchema),
    updated_time: v.optional(UpdatedTimeSchema),
    window_of: v.optional(v.array(PidReferenceSchema)),
  }),
  v.metadata({ ref: 'window' }),
)

export type Window = v.InferOutput<typeof WindowSchema>

export const ResultsSchema = v.pipe(
  v.strictObject({
    availability: v.optional(AvailabilitySchema),
    brand: v.optional(BrandSchema),
    broadcast: v.optional(BroadcastSchema),
    chapter: v.optional(ItemSchema),
    clip: v.optional(ClipSchema),
    collection: v.optional(GroupBodySchema),
    contributor: v.optional(ContributorSchema),
    episode: v.optional(EpisodeSchema),
    franchise: v.optional(GroupBodySchema),
    gallery: v.optional(GroupBodySchema),
    highlight: v.optional(ItemSchema),
    image: v.optional(ImageSchema),
    master_brand: v.optional(MasterBrandSchema),
    more_than: v.optional(v.pipe(v.number(), v.integer())),
    music: v.optional(ItemSchema),
    other: v.optional(ItemSchema),
    page: v.pipe(v.number(), v.integer()),
    page_size: v.pipe(v.number(), v.integer()),
    promotion: v.optional(PromotionSchema),
    season: v.optional(GroupBodySchema),
    series: v.optional(SeriesSchema),
    service: v.optional(ServiceSchema),
    speech: v.optional(ItemSchema),
    total: v.optional(v.pipe(v.number(), v.integer())),
    version_group: v.optional(VersionGroupSchema),
    window: v.optional(WindowSchema),
  }),
  v.metadata({ ref: 'results' }),
)

export type Results = v.InferOutput<typeof ResultsSchema>

export const NitroSchema = v.pipe(
  v.partial(
    v.looseObject({
      deprecations: DeprecationsSchema,
      filters: FiltersSchema,
      mixins: MixinsSchema,
      pagination: PaginationSchema,
      results: ResultsSchema,
      sorts: SortsSchema,
    }),
  ),
  v.metadata({ ref: 'nitro' }),
)

export type Nitro = v.InferOutput<typeof NitroSchema>

export const OtherSchema = ItemSchema

export type Other = v.InferOutput<typeof OtherSchema>

export const PartnerSchema = PidSchema

export type Partner = v.InferOutput<typeof PartnerSchema>

export const PromotionOfSchema = PidReferenceSchema

export type PromotionOf = v.InferOutput<typeof PromotionOfSchema>

export const PublishedTimeSchema = BroadcastTimeSchema

export type PublishedTime = v.InferOutput<typeof PublishedTimeSchema>

export const ScheduleDateSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
  v.metadata({ ref: 'schedule_date' }),
)

export type ScheduleDate = v.InferOutput<typeof ScheduleDateSchema>

export const SeasonSchema = GroupBodySchema

export type Season = v.InferOutput<typeof SeasonSchema>

export const SeriesOfSchema = PidReferenceSchema

export type SeriesOf = v.InferOutput<typeof SeriesOfSchema>

export const SpeechSchema = ItemSchema

export type Speech = v.InferOutput<typeof SpeechSchema>

export const VersionOfSchema = PidReferenceSchema

export type VersionOf = v.InferOutput<typeof VersionOfSchema>

export const WindowOfSchema = PidReferenceSchema

export type WindowOf = v.InferOutput<typeof WindowOfSchema>

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
