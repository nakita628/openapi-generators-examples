import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorModelSchema = v.partial(
  v.object({
    fault: v.partial(
      v.object({ detail: v.partial(v.object({ errorcode: v.string() })), faultString: v.string() }),
    ),
  }),
)

export type ErrorModel = v.InferOutput<typeof ErrorModelSchema>

export const DateRangeSchema = v.partial(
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
)

export type DateRange = v.InferOutput<typeof DateRangeSchema>

export const AccurateProgrammeTimeSchema = DateRangeSchema

export type AccurateProgrammeTime = v.InferOutput<typeof AccurateProgrammeTimeSchema>

export const BroadcastTimeSchema = v.intersect([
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
])

export type BroadcastTime = v.InferOutput<typeof BroadcastTimeSchema>

export const AccurateTimeSchema = BroadcastTimeSchema

export type AccurateTime = v.InferOutput<typeof AccurateTimeSchema>

export const ActualStartSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ActualStart = v.InferOutput<typeof ActualStartSchema>

export const AdvertisingAllowedSchema = v.pipe(v.string(), v.regex(/[a-z0-9_]+/))

export type AdvertisingAllowed = v.InferOutput<typeof AdvertisingAllowedSchema>

export const AffectedBySchema = v.partial(
  v.strictObject({
    filter: v.array(
      v.strictObject({
        description: v.string(),
        filter: v.optional(v.array(v.strictObject({ description: v.string(), name: v.string() }))),
        name: v.string(),
      }),
    ),
  }),
)

export type AffectedBy = v.InferOutput<typeof AffectedBySchema>

export const AlternateImagesMixinSchema = v.strictObject({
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
})

export type AlternateImagesMixin = v.InferOutput<typeof AlternateImagesMixinSchema>

export const PidSchema = v.pipe(v.string(), v.regex(/([a-z0-9\.\-]+|.*PID.*)/))

export type Pid = v.InferOutput<typeof PidSchema>

export const TitleSchema = v.string()

export type Title = v.InferOutput<typeof TitleSchema>

export const ContainersTitleSchema = v.string()

export type ContainersTitle = v.InferOutput<typeof ContainersTitleSchema>

export const PresentationTitleSchema = v.string()

export type PresentationTitle = v.InferOutput<typeof PresentationTitleSchema>

export const AncestorTitlesSchema = v.partial(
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
)

export type AncestorTitles = v.InferOutput<typeof AncestorTitlesSchema>

export const ReferenceAttributesSchema = v.strictObject({
  href: v.string(),
  result_type: v.string(),
})

export type ReferenceAttributes = v.InferOutput<typeof ReferenceAttributesSchema>

export const ReferenceSchema = v.intersect([
  ReferenceAttributesSchema,
  v.partial(v.looseObject({ href_deprecated: v.boolean(), result_type_deprecated: v.boolean() })),
])

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const AncestorsSchema = ReferenceSchema

export type Ancestors = v.InferOutput<typeof AncestorsSchema>

export const AncestorsTitlesSchema = v.partial(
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
)

export type AncestorsTitles = v.InferOutput<typeof AncestorsTitlesSchema>

export const PidReferenceSchema = v.strictObject({
  href: v.optional(v.string()),
  pid: PidSchema,
  position: v.optional(v.pipe(v.number(), v.integer())),
  result_type: v.string(),
})

export type PidReference = v.InferOutput<typeof PidReferenceSchema>

export const MediaProfileGroupSchema = v.partial(
  v.strictObject({
    '#text': v.string(),
    context: v.string(),
    pid: PidSchema,
    platform: v.string(),
    territory: v.string(),
    transport: v.string(),
  }),
)

export type MediaProfileGroup = v.InferOutput<typeof MediaProfileGroupSchema>

export const MediaProfileGroupsSchema = v.partial(
  v.strictObject({ media_profile_group: v.array(MediaProfileGroupSchema) }),
)

export type MediaProfileGroups = v.InferOutput<typeof MediaProfileGroupsSchema>

export const ServiceReferenceSchema = v.strictObject({
  href: v.string(),
  result_type: v.string(),
  sid: v.string(),
})

export type ServiceReference = v.InferOutput<typeof ServiceReferenceSchema>

export const AvailabilityDebugSchema = v.strictObject({
  availability_of: PidReferenceSchema,
  media_profile_groups: v.optional(MediaProfileGroupsSchema),
  service: v.optional(ServiceReferenceSchema),
  territory: v.optional(v.string()),
})

export type AvailabilityDebug = v.InferOutput<typeof AvailabilityDebugSchema>

export const AvailabilityOfSchema = v.strictObject({
  href: v.string(),
  pid: PidSchema,
  result_type: v.string(),
  type: v.optional(v.string()),
})

export type AvailabilityOf = v.InferOutput<typeof AvailabilityOfSchema>

export const AvailabilityTypeSchema = v.picklist(['ondemand', 'simulcast', 'webcast'])

export type AvailabilityType = v.InferOutput<typeof AvailabilityTypeSchema>

export const MediaSetSchema = v.string()

export type MediaSet = v.InferOutput<typeof MediaSetSchema>

export const RevocationStatusSchema = v.string()

export type RevocationStatus = v.InferOutput<typeof RevocationStatusSchema>

export const ScheduledTimeSchema = v.partial(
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
)

export type ScheduledTime = v.InferOutput<typeof ScheduledTimeSchema>

export const StatusSchema = v.string()

export type Status = v.InferOutput<typeof StatusSchema>

export const AvailabilitySchema = v.strictObject({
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
})

export type Availability = v.InferOutput<typeof AvailabilitySchema>

export const AvailabilityMixinSchema = v.partial(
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
)

export type AvailabilityMixin = v.InferOutput<typeof AvailabilityMixinSchema>

export const AvailableMediaSetsSchema = v.partial(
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
)

export type AvailableMediaSets = v.InferOutput<typeof AvailableMediaSetsSchema>

export const AvailableVersionsMediaSetsSchema = v.partial(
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
)

export type AvailableVersionsMediaSets = v.InferOutput<typeof AvailableVersionsMediaSetsSchema>

export const AvailableMixinsSchema = v.strictObject({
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
})

export type AvailableMixins = v.InferOutput<typeof AvailableMixinsSchema>

export const WarningItemsSchema = v.partial(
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
)

export type WarningItems = v.InferOutput<typeof WarningItemsSchema>

export const WarningTextsSchema = v.partial(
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
)

export type WarningTexts = v.InferOutput<typeof WarningTextsSchema>

export const GuidanceWarningsSchema = v.partial(
  v.strictObject({
    warnings: v.partial(
      v.strictObject({
        warning_items: WarningItemsSchema,
        warning_texts: WarningTextsSchema,
        warnings: v.partial(
          v.strictObject({ warning_items: WarningItemsSchema, warning_texts: WarningTextsSchema }),
        ),
      }),
    ),
  }),
)

export type GuidanceWarnings = v.InferOutput<typeof GuidanceWarningsSchema>

export const AvailableVersionsElementSchema = v.partial(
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
)

export type AvailableVersionsElement = v.InferOutput<typeof AvailableVersionsElementSchema>

export const AvailableSimulcastsSchema = v.strictObject({
  available: v.pipe(v.number(), v.integer()),
  available_versions_element: AvailableVersionsElementSchema,
})

export type AvailableSimulcasts = v.InferOutput<typeof AvailableSimulcastsSchema>

export const AvailableVersionsSchema = v.strictObject({
  available: v.pipe(v.number(), v.integer()),
  available_versions_element: AvailableVersionsElementSchema,
})

export type AvailableVersions = v.InferOutput<typeof AvailableVersionsSchema>

export const AvailableWebcastsSchema = v.strictObject({
  available: v.pipe(v.number(), v.integer()),
  available_versions_element: AvailableVersionsElementSchema,
})

export type AvailableWebcasts = v.InferOutput<typeof AvailableWebcastsSchema>

export const ContributionsMixinContributorNameSchema = v.strictObject({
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
})

export type ContributionsMixinContributorName = v.InferOutput<
  typeof ContributionsMixinContributorNameSchema
>

export const TypeSchema = v.string()

export type Type = v.InferOutput<typeof TypeSchema>

export const ContributionsMixinContributorSchema = v.strictObject({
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
})

export type ContributionsMixinContributor = v.InferOutput<
  typeof ContributionsMixinContributorSchema
>

export const ContributionsMixinContributionSchema = v.strictObject({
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
})

export type ContributionsMixinContribution = v.InferOutput<
  typeof ContributionsMixinContributionSchema
>

export const ContributionsMixinSchema = v.strictObject({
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
})

export type ContributionsMixin = v.InferOutput<typeof ContributionsMixinSchema>

export const EmbargoedSchema = v.picklist(['true', 'false'])

export type Embargoed = v.InferOutput<typeof EmbargoedSchema>

export const ExpectedChildCountSchema = v.pipe(v.number(), v.integer())

export type ExpectedChildCount = v.InferOutput<typeof ExpectedChildCountSchema>

export const GenreSchema = v.partial(
  v.strictObject({ '#text': v.string(), id: v.string(), type: v.string() }),
)

export type Genre = v.InferOutput<typeof GenreSchema>

export const GenreGroupSchema = v.strictObject({
  genres: v.partial(v.strictObject({ genre: v.array(GenreSchema) })),
  id: v.optional(v.string()),
  type: v.optional(v.string()),
})

export type GenreGroup = v.InferOutput<typeof GenreGroupSchema>

export const GenreGroupingsTypeSchema = v.partial(
  v.strictObject({ genre_group: v.array(GenreGroupSchema) }),
)

export type GenreGroupingsType = v.InferOutput<typeof GenreGroupingsTypeSchema>

export const IdentifierSchema = v.partial(
  v.strictObject({ '#text': v.string(), authority: v.string(), type: v.string() }),
)

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const IdentifiersSchema = v.strictObject({
  identifier: v.pipe(v.array(IdentifierSchema), v.minLength(1)),
})

export type Identifiers = v.InferOutput<typeof IdentifiersSchema>

export const DeprecationAttributesSchema = v.strictObject({
  deprecated: v.boolean(),
  deprecated_since: v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
  replaced_by: v.string(),
})

export type DeprecationAttributes = v.InferOutput<typeof DeprecationAttributesSchema>

export const ImageLinkSchema = v.strictObject({
  image: v.union([
    DeprecationAttributesSchema,
    v.object({
      image: v.strictObject({ pid: v.optional(PidSchema), template_url: v.string() }),
      pid: v.optional(PidSchema),
      template_url: v.string(),
    }),
  ]),
})

export type ImageLink = v.InferOutput<typeof ImageLinkSchema>

export const ImagesMixinSchema = v.strictObject({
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
})

export type ImagesMixin = v.InferOutput<typeof ImagesMixinSchema>

export const IsEmbeddableSchema = v.boolean()

export type IsEmbeddable = v.InferOutput<typeof IsEmbeddableSchema>

export const MidSchema = v.string()

export type Mid = v.InferOutput<typeof MidSchema>

export const MasterBrandLinkSchema = v.strictObject({
  master_brand: v.strictObject({
    href: v.string(),
    master_brand: v.strictObject({ href: v.string(), mid: MidSchema, result_type: v.string() }),
    mid: MidSchema,
    result_type: v.string(),
  }),
})

export type MasterBrandLink = v.InferOutput<typeof MasterBrandLinkSchema>

export const PreviousNextMixinSchema = v.strictObject({
  previous_next: v.strictObject({
    next: v.optional(ReferenceSchema),
    previous: v.optional(ReferenceSchema),
    previous_next: v.partial(v.strictObject({ next: ReferenceSchema, previous: ReferenceSchema })),
  }),
})

export type PreviousNextMixin = v.InferOutput<typeof PreviousNextMixinSchema>

export const FormatSchema = v.partial(
  v.strictObject({ '#text': v.string(), format_id: v.string() }),
)

export type Format = v.InferOutput<typeof FormatSchema>

export const ProgrammeFormatsSchema = v.strictObject({
  format: v.pipe(v.array(FormatSchema), v.minLength(1)),
})

export type ProgrammeFormats = v.InferOutput<typeof ProgrammeFormatsSchema>

export const ProgrammeTypeSchema = v.strictObject({ value: v.string() })

export type ProgrammeType = v.InferOutput<typeof ProgrammeTypeSchema>

export const IsExternalSchema = v.boolean()

export type IsExternal = v.InferOutput<typeof IsExternalSchema>

export const PositionSchema = v.pipe(v.number(), v.integer())

export type Position = v.InferOutput<typeof PositionSchema>

export const LongSchema = v.string()

export type Long = v.InferOutput<typeof LongSchema>

export const MediumSchema = v.string()

export type Medium = v.InferOutput<typeof MediumSchema>

export const ShortSchema = v.string()

export type Short = v.InferOutput<typeof ShortSchema>

export const SynopsesSchema = v.partial(
  v.strictObject({ long: LongSchema, medium: MediumSchema, short: ShortSchema }),
)

export type Synopses = v.InferOutput<typeof SynopsesSchema>

export const UriSchema = v.string()

export type Uri = v.InferOutput<typeof UriSchema>

export const RelatedLinkSchema = v.strictObject({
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
})

export type RelatedLink = v.InferOutput<typeof RelatedLinkSchema>

export const RelatedLinksSchema = v.partial(
  v.strictObject({ related_link: v.array(RelatedLinkSchema) }),
)

export type RelatedLinks = v.InferOutput<typeof RelatedLinksSchema>

export const ReleaseDateGroupSchema = v.partial(
  v.strictObject({
    release_date: v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
    release_year: v.pipe(v.string(), v.regex(/[0-9]{4}/)),
    release_year_month: v.pipe(v.string(), v.regex(/[0-9]{4}-[0-9]{2}/)),
  }),
)

export type ReleaseDateGroup = v.InferOutput<typeof ReleaseDateGroupSchema>

export const UpdatedTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type UpdatedTime = v.InferOutput<typeof UpdatedTimeSchema>

export const BrandSchema = v.strictObject({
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
})

export type Brand = v.InferOutput<typeof BrandSchema>

export const IdSchema = v.partial(
  v.strictObject({ '#text': v.string(), authority: v.string(), type: v.string() }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const IdsSchema = v.strictObject({ id: v.pipe(v.array(IdSchema), v.minLength(1)) })

export type Ids = v.InferOutput<typeof IdsSchema>

export const IsAudioDescribedSchema = v.boolean()

export type IsAudioDescribed = v.InferOutput<typeof IsAudioDescribedSchema>

export const IsBlankedSchema = v.boolean()

export type IsBlanked = v.InferOutput<typeof IsBlankedSchema>

export const IsCriticalSchema = v.boolean()

export type IsCritical = v.InferOutput<typeof IsCriticalSchema>

export const IsRepeatSchema = v.boolean()

export type IsRepeat = v.InferOutput<typeof IsRepeatSchema>

export const IsSimulcastSchema = v.boolean()

export type IsSimulcast = v.InferOutput<typeof IsSimulcastSchema>

export const TxTimeSchema = v.partial(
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
)

export type TxTime = v.InferOutput<typeof TxTimeSchema>

export const BroadcastSchema = v.strictObject({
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
})

export type Broadcast = v.InferOutput<typeof BroadcastSchema>

export const BroadcastOfSchema = PidReferenceSchema

export type BroadcastOf = v.InferOutput<typeof BroadcastOfSchema>

export const SidSchema = v.pipe(v.string(), v.regex(/[a-z0-9A-Z_\.\-]+/))

export type Sid = v.InferOutput<typeof SidSchema>

export const BroadcasterSchema = v.strictObject({
  href: v.string(),
  result_type: v.string(),
  sid: SidSchema,
})

export type Broadcaster = v.InferOutput<typeof BroadcasterSchema>

export const CaptionSchema = v.string()

export type Caption = v.InferOutput<typeof CaptionSchema>

export const CatalogueNumberSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))

export type CatalogueNumber = v.InferOutput<typeof CatalogueNumberSchema>

export const MusicCodeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8))

export type MusicCode = v.InferOutput<typeof MusicCodeSchema>

export const OffsetInSchema = v.strictObject({
  href: v.string(),
  offset: v.optional(v.pipe(v.number(), v.integer())),
  position: v.optional(v.number()),
  programme: PidSchema,
  version: PidSchema,
})

export type OffsetIn = v.InferOutput<typeof OffsetInSchema>

export const OffsetsSchema = v.partial(v.strictObject({ offset_in: v.array(OffsetInSchema) }))

export type Offsets = v.InferOutput<typeof OffsetsSchema>

export const PlayedInLinksSchema = v.partial(
  v.strictObject({
    played_in: v.partial(
      v.strictObject({
        href: v.string(),
        played_in: v.partial(v.strictObject({ href: v.string(), result_type: v.string() })),
        result_type: v.string(),
      }),
    ),
  }),
)

export type PlayedInLinks = v.InferOutput<typeof PlayedInLinksSchema>

export const PlayEventSchema = v.strictObject({
  offset: v.optional(v.pipe(v.number(), v.integer())),
  pid: PidSchema,
  played_in_links: v.optional(v.array(PlayedInLinksSchema)),
  position: v.optional(v.number()),
  synopses: v.optional(SynopsesSchema),
  title: v.optional(v.string()),
})

export type PlayEvent = v.InferOutput<typeof PlayEventSchema>

export const PlayEventsSchema = v.partial(v.strictObject({ play_event: v.array(PlayEventSchema) }))

export type PlayEvents = v.InferOutput<typeof PlayEventsSchema>

export const PublisherSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type Publisher = v.InferOutput<typeof PublisherSchema>

export const RecordLabelSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type RecordLabel = v.InferOutput<typeof RecordLabelSchema>

export const RecordingDateSchema = v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(10))

export type RecordingDate = v.InferOutput<typeof RecordingDateSchema>

export const ReleaseTitleSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type ReleaseTitle = v.InferOutput<typeof ReleaseTitleSchema>

export const SnippetUrlSchema = v.string()

export type SnippetUrl = v.InferOutput<typeof SnippetUrlSchema>

export const SourceMediaSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type SourceMedia = v.InferOutput<typeof SourceMediaSchema>

export const TrackNumberSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8))

export type TrackNumber = v.InferOutput<typeof TrackNumberSchema>

export const TrackSideSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8))

export type TrackSide = v.InferOutput<typeof TrackSideSchema>

export const ItemSchema = v.strictObject({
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
})

export type Item = v.InferOutput<typeof ItemSchema>

export const ChapterSchema = ItemSchema

export type Chapter = v.InferOutput<typeof ChapterSchema>

export const DeprecatedReferenceElementSchema = v.intersect([
  ReferenceAttributesSchema,
  DeprecationAttributesSchema,
])

export type DeprecatedReferenceElement = v.InferOutput<typeof DeprecatedReferenceElementSchema>

export const GenreGroupsTypeSchema = v.intersect([
  DeprecatedReferenceElementSchema,
  v.partial(v.looseObject({ genre_group: v.array(GenreGroupSchema) })),
])

export type GenreGroupsType = v.InferOutput<typeof GenreGroupsTypeSchema>

export const MediaTypeSchema = v.picklist(['Video', 'Audio'])

export type MediaType = v.InferOutput<typeof MediaTypeSchema>

export const OriginalVersionDurationSchema = v.partial(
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
)

export type OriginalVersionDuration = v.InferOutput<typeof OriginalVersionDurationSchema>

export const VersionAvailabilitySchema = v.strictObject({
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
})

export type VersionAvailability = v.InferOutput<typeof VersionAvailabilitySchema>

export const VersionAvailabilityMixinSchema = v.partial(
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
)

export type VersionAvailabilityMixin = v.InferOutput<typeof VersionAvailabilityMixinSchema>

export const VersionsSchema = v.strictObject({
  available: v.pipe(v.number(), v.integer()),
  version_availability_mixin: VersionAvailabilityMixinSchema,
})

export type Versions = v.InferOutput<typeof VersionsSchema>

export const VersionsMixinSchema = v.partial(
  v.strictObject({
    available_simulcasts: AvailableSimulcastsSchema,
    available_versions: AvailableVersionsSchema,
    available_webcasts: AvailableWebcastsSchema,
    versions: v.array(VersionsSchema),
  }),
)

export type VersionsMixin = v.InferOutput<typeof VersionsMixinSchema>

export const ClipSchema = v.strictObject({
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
})

export type Clip = v.InferOutput<typeof ClipSchema>

export const ClipOfSchema = PidReferenceSchema

export type ClipOf = v.InferOutput<typeof ClipOfSchema>

export const CodeSchema = v.string()

export type Code = v.InferOutput<typeof CodeSchema>

export const ForProgrammeSchema = v.partial(v.strictObject({ href: v.string() }))

export type ForProgramme = v.InferOutput<typeof ForProgrammeSchema>

export const ForProgrammesSchema = v.partial(
  v.strictObject({ for_programme: v.array(ForProgrammeSchema) }),
)

export type ForProgrammes = v.InferOutput<typeof ForProgrammesSchema>

export const ScheduledSchema = v.partial(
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
)

export type Scheduled = v.InferOutput<typeof ScheduledSchema>

export const UrlKeySchema = v.string()

export type UrlKey = v.InferOutput<typeof UrlKeySchema>

export const GroupBodySchema = v.strictObject({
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
})

export type GroupBody = v.InferOutput<typeof GroupBodySchema>

export const CollectionSchema = GroupBodySchema

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CompetitionWarningSchema = v.boolean()

export type CompetitionWarning = v.InferOutput<typeof CompetitionWarningSchema>

export const ContextSchema = v.strictObject({
  cascades_to_descendants: v.optional(v.boolean()),
  href: v.optional(v.string()),
  pid: PidSchema,
  result_type: v.string(),
})

export type Context = v.InferOutput<typeof ContextSchema>

export const ContributorNameSchema = v.strictObject({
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
})

export type ContributorName = v.InferOutput<typeof ContributorNameSchema>

export const ContributorToSchema = v.strictObject({ href: v.string(), result_type: v.string() })

export type ContributorTo = v.InferOutput<typeof ContributorToSchema>

export const DisambiguationSchema = v.string()

export type Disambiguation = v.InferOutput<typeof DisambiguationSchema>

export const ContributorSchema = v.strictObject({
  contributor_name: v.optional(ContributorNameSchema),
  contributor_to: v.optional(v.array(ContributorToSchema)),
  disambiguation: v.optional(DisambiguationSchema),
  href: v.optional(v.string()),
  identifiers: v.optional(IdentifiersSchema),
  ids: v.optional(IdsSchema),
  partner: PidSchema,
  pid: PidSchema,
  type: v.optional(TypeSchema),
})

export type Contributor = v.InferOutput<typeof ContributorSchema>

export const CreditsTimeSchema = v.partial(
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
)

export type CreditsTime = v.InferOutput<typeof CreditsTimeSchema>

export const DatumSchema = v.string()

export type Datum = v.InferOutput<typeof DatumSchema>

export const DataSchema = v.partial(v.strictObject({ datum: DatumSchema }))

export type Data = v.InferOutput<typeof DataSchema>

export const DateRange2Schema = DateRangeSchema

export type DateRange2 = v.InferOutput<typeof DateRange2Schema>

export const DependencyOnSchema = v.partial(
  v.strictObject({ filter: v.string(), value: v.string() }),
)

export type DependencyOn = v.InferOutput<typeof DependencyOnSchema>

export const DeprecatedSchema = v.strictObject({
  deprecated_since: v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
  name: v.string(),
  replaced_by: v.optional(v.string()),
  replacement_type: v.optional(v.string()),
  type: v.string(),
})

export type Deprecated = v.InferOutput<typeof DeprecatedSchema>

export const DeprecationsSchema = v.partial(
  v.strictObject({ deprecated: v.array(DeprecatedSchema) }),
)

export type Deprecations = v.InferOutput<typeof DeprecationsSchema>

export const DescriptionSchema = v.string()

export type Description = v.InferOutput<typeof DescriptionSchema>

export const DimensionsSchema = v.partial(
  v.strictObject({
    height: v.pipe(v.number(), v.integer()),
    width: v.pipe(v.number(), v.integer()),
  }),
)

export type Dimensions = v.InferOutput<typeof DimensionsSchema>

export const EndSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type End = v.InferOutput<typeof EndSchema>

export const EndTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type EndTime = v.InferOutput<typeof EndTimeSchema>

export const HasGuidanceSchema = v.boolean()

export type HasGuidance = v.InferOutput<typeof HasGuidanceSchema>

export const IsStackedSchema = v.boolean()

export type IsStacked = v.InferOutput<typeof IsStackedSchema>

export const EpisodeSchema = v.strictObject({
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
})

export type Episode = v.InferOutput<typeof EpisodeSchema>

export const EpisodeOfSchema = PidReferenceSchema

export type EpisodeOf = v.InferOutput<typeof EpisodeOfSchema>

export const ErrorNameSchema = v.string()

export type ErrorName = v.InferOutput<typeof ErrorNameSchema>

export const ExprSchema = v.string()

export type Expr = v.InferOutput<typeof ExprSchema>

export const FormatStringSchema = v.string()

export type FormatString = v.InferOutput<typeof FormatStringSchema>

export const MessageSchema = v.string()

export type Message = v.InferOutput<typeof MessageSchema>

export const RetryableSchema = v.boolean()

export type Retryable = v.InferOutput<typeof RetryableSchema>

export const XqueryVersionSchema = v.pipe(
  v.picklist(['1.0-ml', '0.9-ml', '1.0', 'XSLT']),
  v.description('The XQuery language version.'),
)

export type XqueryVersion = v.InferOutput<typeof XqueryVersionSchema>

export const ErrorSchema = v.strictObject({
  code: CodeSchema,
  data: DataSchema,
  'error-name': ErrorNameSchema,
  expr: ExprSchema,
  'format-string': FormatStringSchema,
  message: MessageSchema,
  retryable: RetryableSchema,
  'xquery-version': XqueryVersionSchema,
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorsSchema = v.partial(v.strictObject({ error: ErrorSchema }))

export type Errors = v.InferOutput<typeof ErrorsSchema>

export const ReleaseStatusTypeSchema = v.picklist(['alpha', 'beta', 'supported', 'deprecated'])

export type ReleaseStatusType = v.InferOutput<typeof ReleaseStatusTypeSchema>

export const OptionSchema = v.strictObject({
  href: v.optional(v.string()),
  release_status: v.optional(ReleaseStatusTypeSchema),
  title: v.string(),
  value: v.string(),
})

export type Option = v.InferOutput<typeof OptionSchema>

export const ProhibitsSchema = v.partial(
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
)

export type Prohibits = v.InferOutput<typeof ProhibitsSchema>

export const FilterSchema = v.strictObject({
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
})

export type Filter = v.InferOutput<typeof FilterSchema>

export const UnstableFiltersSchema = v.partial(v.strictObject({ filter: v.array(FilterSchema) }))

export type UnstableFilters = v.InferOutput<typeof UnstableFiltersSchema>

export const FiltersSchema = v.partial(
  v.strictObject({ filter: v.array(FilterSchema), unstable_filters: UnstableFiltersSchema }),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const MixinSchema = v.strictObject({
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
})

export type Mixin = v.InferOutput<typeof MixinSchema>

export const UnstableMixinsSchema = v.partial(v.strictObject({ mixin: v.array(MixinSchema) }))

export type UnstableMixins = v.InferOutput<typeof UnstableMixinsSchema>

export const MixinsSchema = v.partial(
  v.strictObject({ mixin: v.array(MixinSchema), unstable_mixins: UnstableMixinsSchema }),
)

export type Mixins = v.InferOutput<typeof MixinsSchema>

export const SortDirectionSchema = v.strictObject({
  href: v.string(),
  is_default: v.string(),
  name: v.string(),
  value: v.string(),
})

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const SortSchema = v.strictObject({
  deprecated: v.optional(v.boolean()),
  deprecated_since: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))),
  guaranteed_until: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))),
  is_default: v.optional(v.string()),
  name: v.string(),
  release_status: v.optional(ReleaseStatusTypeSchema),
  replaced_by: v.optional(v.string()),
  sort_direction: v.optional(v.array(SortDirectionSchema)),
  title: v.string(),
})

export type Sort = v.InferOutput<typeof SortSchema>

export const UnstableSortsSchema = v.partial(v.strictObject({ sort: v.array(SortSchema) }))

export type UnstableSorts = v.InferOutput<typeof UnstableSortsSchema>

export const SortsSchema = v.partial(
  v.strictObject({ sort: v.array(SortSchema), unstable_sorts: UnstableSortsSchema }),
)

export type Sorts = v.InferOutput<typeof SortsSchema>

export const FeedSchema = v.strictObject({
  deprecations: v.optional(DeprecationsSchema),
  filters: v.optional(FiltersSchema),
  href: v.string(),
  mixins: v.optional(MixinsSchema),
  name: v.string(),
  rel: v.string(),
  release_status: v.optional(ReleaseStatusTypeSchema),
  sorts: v.optional(SortsSchema),
  title: v.string(),
})

export type Feed = v.InferOutput<typeof FeedSchema>

export const FeedsSchema = v.partial(
  v.strictObject({
    deployment_root: v.string(),
    deprecations: DeprecationsSchema,
    feed: v.array(FeedSchema),
  }),
)

export type Feeds = v.InferOutput<typeof FeedsSchema>

export const FocusPointSchema = v.partial(
  v.strictObject({ x: v.pipe(v.number(), v.integer()), y: v.pipe(v.number(), v.integer()) }),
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

export const SizeSchema = v.partial(v.strictObject({ units: v.string() }))

export type Size = v.InferOutput<typeof SizeSchema>

export const SourceAssetSchema = v.partial(
  v.strictObject({
    dimensions: DimensionsSchema,
    focus_point: FocusPointSchema,
    mime_type: v.string(),
    size: SizeSchema,
    uri: v.string(),
  }),
)

export type SourceAsset = v.InferOutput<typeof SourceAssetSchema>

export const ImageSchema = v.strictObject({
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
})

export type Image = v.InferOutput<typeof ImageSchema>

export const IsConcreteSchema = v.boolean()

export type IsConcrete = v.InferOutput<typeof IsConcreteSchema>

export const IsDownloadableSchema = v.boolean()

export type IsDownloadable = v.InferOutput<typeof IsDownloadableSchema>

export const IsSignedSchema = v.boolean()

export type IsSigned = v.InferOutput<typeof IsSignedSchema>

export const IsStreamableSchema = v.boolean()

export type IsStreamable = v.InferOutput<typeof IsStreamableSchema>

export const ItemOfSchema = ReferenceSchema

export type ItemOf = v.InferOutput<typeof ItemOfSchema>

export const ItemsForSchema = ReferenceSchema

export type ItemsFor = v.InferOutput<typeof ItemsForSchema>

export const NameSchema = v.string()

export type Name = v.InferOutput<typeof NameSchema>

export const MasterBrandSchema = v.strictObject({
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
})

export type MasterBrand = v.InferOutput<typeof MasterBrandSchema>

export const MediaAvailabilityTimeSchema = DateRangeSchema

export type MediaAvailabilityTime = v.InferOutput<typeof MediaAvailabilityTimeSchema>

export const MusicSchema = ItemSchema

export type Music = v.InferOutput<typeof MusicSchema>

export const NextSchema = v.strictObject({ href: v.string() })

export type Next = v.InferOutput<typeof NextSchema>

export const PreviousSchema = v.strictObject({ href: v.string() })

export type Previous = v.InferOutput<typeof PreviousSchema>

export const PaginationSchema = v.partial(
  v.strictObject({ next: NextSchema, previous: PreviousSchema }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const PrioritySchema = v.pipe(v.number(), v.integer())

export type Priority = v.InferOutput<typeof PrioritySchema>

export const PromotedBySchema = v.string()

export type PromotedBy = v.InferOutput<typeof PromotedBySchema>

export const PromotedForSchema = v.string()

export type PromotedFor = v.InferOutput<typeof PromotedForSchema>

export const StartTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type StartTime = v.InferOutput<typeof StartTimeSchema>

export const UrlSchema = v.string()

export type Url = v.InferOutput<typeof UrlSchema>

export const PromotionSchema = v.strictObject({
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
})

export type Promotion = v.InferOutput<typeof PromotionSchema>

export const SeriesSchema = v.strictObject({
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
})

export type Series = v.InferOutput<typeof SeriesSchema>

export const RegionSchema = v.string()

export type Region = v.InferOutput<typeof RegionSchema>

export const ServiceSchema = v.strictObject({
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
})

export type Service = v.InferOutput<typeof ServiceSchema>

export const TypesWithIdSchema = v.strictObject({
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
})

export type TypesWithId = v.InferOutput<typeof TypesWithIdSchema>

export const VersionTypesWithIdSchema = v.strictObject({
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
})

export type VersionTypesWithId = v.InferOutput<typeof VersionTypesWithIdSchema>

export const WarningSchema = v.partial(
  v.strictObject({ '#text': v.string(), short_description: v.string(), warning_code: v.string() }),
)

export type Warning = v.InferOutput<typeof WarningSchema>

export const WarningTextSchema = v.partial(
  v.strictObject({ '#text': v.string(), length: v.string() }),
)

export type WarningText = v.InferOutput<typeof WarningTextSchema>

export const WarningsSchema = v.partial(
  v.strictObject({ warning: v.array(WarningSchema), warning_text: v.array(WarningTextSchema) }),
)

export type Warnings = v.InferOutput<typeof WarningsSchema>

export const VersionGroupSchema = v.strictObject({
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
})

export type VersionGroup = v.InferOutput<typeof VersionGroupSchema>

export const PublicationRightsSchema = v.partial(
  v.strictObject({
    '#text': v.string(),
    context: v.string(),
    platform: v.string(),
    territory: v.string(),
    transport: v.string(),
  }),
)

export type PublicationRights = v.InferOutput<typeof PublicationRightsSchema>

export const ScheduledPublicationRightsSchema = v.partial(
  v.strictObject({ publication_rights: v.array(PublicationRightsSchema) }),
)

export type ScheduledPublicationRights = v.InferOutput<typeof ScheduledPublicationRightsSchema>

export const WindowSchema = v.strictObject({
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
})

export type Window = v.InferOutput<typeof WindowSchema>

export const ResultsSchema = v.strictObject({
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
})

export type Results = v.InferOutput<typeof ResultsSchema>

export const NitroSchema = v.partial(
  v.looseObject({
    deprecations: DeprecationsSchema,
    filters: FiltersSchema,
    mixins: MixinsSchema,
    pagination: PaginationSchema,
    results: ResultsSchema,
    sorts: SortsSchema,
  }),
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

export const ScheduleDateSchema = v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/))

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

export const getHandler = defineHandler({})

export const getAvailabilitiesHandler = defineHandler({
  query: v.object({
    sort: v.optional(v.literal('scheduled_start')),
    sort_direction: v.optional(v.picklist(['ascending', 'descending'])),
    availability: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('available')),
      ),
    ),
    descendants_of: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    media_set: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 300 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(300),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    territory: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['uk', 'nonuk', 'world'])),
      ),
    ),
    debug: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: NitroSchema,
})

export const getBroadcastsHandler = defineHandler({
  query: v.object({
    sort: v.optional(v.literal('start_date')),
    sort_direction: v.optional(v.picklist(['ascending', 'descending'])),
    mixin: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('titles')),
      ),
    ),
    authority: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    descendants_of: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    end_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    format: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    genre: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    item: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 300 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(300),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    people: v.optional(v.string()),
    pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    q: v.optional(v.string()),
    schedule_day: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    schedule_day_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    schedule_day_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    service_master_brand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    start_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    version: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
  }),
  response: NitroSchema,
})

export const getGroupsHandler = defineHandler({
  query: v.object({
    sort: v.optional(v.literal('pid')),
    sort_direction: v.optional(v.literal('descending')),
    mixin: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['alternate_images', 'group_for', 'images', 'related_links'])),
      ),
    ),
    for_descendants_of: v.optional(
      v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    ),
    for_programme: v.optional(
      v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    ),
    group: v.optional(
      v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    ),
    group_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['collection', 'franchise', 'gallery', 'season'])),
      ),
    ),
    member: v.optional(
      v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 300 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(300),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    partner_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    partner_pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.optional(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
            's0000001',
          ),
        ),
      ),
    ),
    pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    q: v.optional(v.string()),
    embargoed: v.optional(v.picklist(['include', 'exclude', 'only'])),
  }),
  response: NitroSchema,
})

export const getImagesHandler = defineHandler({
  query: v.object({
    sort: v.optional(v.picklist(['group_position', 'pid'])),
    sort_direction: v.optional(v.picklist(['ascending', 'descending'])),
    group: v.optional(
      v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    ),
    image_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['standard', 'podcast', 'store', 'portrait', 'letterbox'])),
      ),
    ),
    is_alternate_image_for: v.optional(
      v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    ),
    is_image_for: v.optional(
      v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 300 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(300),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    partner_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    partner_pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.optional(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
            's0000001',
          ),
        ),
      ),
    ),
    pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    q: v.optional(v.string()),
    embargoed: v.optional(v.picklist(['include', 'exclude', 'only'])),
  }),
  response: NitroSchema,
})

export const getItemsHandler = defineHandler({
  query: v.object({
    sort: v.optional(v.literal('pid')),
    sort_direction: v.optional(v.literal('descending')),
    mixin: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['contributions', 'images', 'offset', 'play_event'])),
      ),
    ),
    authority: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    id_type: v.optional(v.string()),
    item_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['chapter', 'highlight', 'music', 'speech', 'other'])),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 300 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(300),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    partner_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    partner_pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.optional(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
            's0000001',
          ),
        ),
      ),
    ),
    people: v.optional(v.string()),
    pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    programme: v.optional(
      v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    ),
    q: v.optional(v.string()),
    segment_event: v.optional(v.string()),
  }),
  response: NitroSchema,
})

export const getMasterBrandsHandler = defineHandler({
  query: v.object({
    sort: v.optional(v.literal('mid')),
    sort_direction: v.optional(v.literal('ascending')),
    mixin: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('images')),
      ),
    ),
    mid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 300 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(300),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    partner_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    partner_pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.optional(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
            's0000001',
          ),
        ),
      ),
    ),
    q: v.optional(v.string()),
  }),
  response: NitroSchema,
})

export const getPeopleHandler = defineHandler({
  query: v.object({
    authority: v.optional(v.string()),
    has_external_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['true', 'false'])),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    id_type: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 300 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(300),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    partner_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    partner_pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.optional(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
            's0000001',
          ),
        ),
      ),
    ),
    pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    programme: v.optional(v.string()),
    q: v.optional(v.string()),
  }),
  response: NitroSchema,
})

export const getPipsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 300 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(300),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    q: v.optional(v.string()),
  }),
  response: NitroSchema,
})

export const getProgrammeDetailsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 300 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(300),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    partner_pid: v.optional(
      v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    ),
    pid: v.optional(
      v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    ),
  }),
  response: NitroSchema,
})

export const getProgrammesHandler = defineHandler({
  query: v.object({
    sort: v.optional(
      v.picklist([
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
      ]),
    ),
    sort_direction: v.optional(v.picklist(['ascending', 'descending'])),
    mixin: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ),
    ),
    audio_described: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['true', 'false'])),
      ),
    ),
    availability: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['available', 'pending'])),
      ),
    ),
    availability_entity_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['episode', 'clip'])),
      ),
    ),
    availability_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    availability_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ondemand', 'webcast', 'simulcast'])),
      ),
    ),
    children_of: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    descendants_of: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    duration: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['short', 'medium', 'long'])),
      ),
    ),
    entity_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['brand', 'series', 'episode', 'clip'])),
      ),
    ),
    format: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    genre: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    group: v.optional(
      v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    ),
    initial_letter: v.optional(v.pipe(v.string(), v.codePoints(1))),
    initial_letter_end: v.optional(v.pipe(v.string(), v.codePoints(1))),
    initial_letter_start: v.optional(v.pipe(v.string(), v.codePoints(1))),
    initial_letter_strict: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.codePoints(1))),
      ),
    ),
    item: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    master_brand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    media_set: v.optional(v.string()),
    media_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['audio', 'audio_video'])),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 300 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(300),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    partner_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    partner_pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.optional(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
            's0000001',
          ),
        ),
      ),
    ),
    payment_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['free', 'bbcstore', 'uscansvod'])),
      ),
    ),
    people: v.optional(
      v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    ),
    pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    promoted_for: v.optional(v.string()),
    q: v.optional(v.string()),
    signed: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['exclusive', 'inclusive', 'exclude'])),
      ),
    ),
    tag_name: v.optional(v.string()),
    tag_scheme: v.optional(v.string()),
    tleo: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['true', 'false'])),
      ),
    ),
    version: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    embargoed: v.optional(v.picklist(['include', 'exclude', 'only'])),
  }),
  response: NitroSchema,
})

export const getPromotionsHandler = defineHandler({
  query: v.object({
    mixin: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('related_links')),
      ),
    ),
    context: v.optional(
      v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 300 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(300),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    partner_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    partner_pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.optional(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
            's0000001',
          ),
        ),
      ),
    ),
    pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    promoted_by: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    promoted_for: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    q: v.optional(v.string()),
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('current')),
      ),
    ),
  }),
  response: NitroSchema,
})

export const getSchedulesHandler = defineHandler({
  query: v.object({
    sort: v.optional(v.literal('start_date')),
    sort_direction: v.optional(v.picklist(['ascending', 'descending'])),
    mixin: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ancestor_titles', 'images', 'titles'])),
      ),
    ),
    authority: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    descendants_of: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    end_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    format: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    genre: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    group: v.optional(
      v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    id_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    item: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 300 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(300),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    partner_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    partner_pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.optional(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
            's0000001',
          ),
        ),
      ),
    ),
    people: v.optional(v.string()),
    pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    q: v.optional(v.string()),
    repeat: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    schedule_day: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    schedule_day_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    schedule_day_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    service_master_brand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    start_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    version: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
  }),
  response: NitroSchema,
})

export const getSchemaHandler = defineHandler({})

export const getServicesHandler = defineHandler({
  query: v.object({
    end_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    mid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 300 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(300),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    partner_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    partner_pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.optional(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
            's0000001',
          ),
        ),
      ),
    ),
    q: v.optional(v.string()),
    service_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ),
    ),
    sid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    start_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: NitroSchema,
})

export const getV1BrandsPidHandler = defineHandler({
  param: v.object({ pid: v.string() }),
  response: NitroSchema,
})

export const getV1BrandsPidFranchisesIndexHandler = defineHandler({
  param: v.object({ pid: v.string() }),
  response: NitroSchema,
})

export const getV1EpisodesPidHandler = defineHandler({
  param: v.object({ pid: v.string() }),
  response: NitroSchema,
})

export const getV1EpisodesPidAncestorsIndexHandler = defineHandler({
  param: v.object({ pid: v.string() }),
  response: NitroSchema,
})

export const getV1EpisodesPidFormatsIndexHandler = defineHandler({
  param: v.object({ pid: v.string() }),
  response: NitroSchema,
})

export const getV1EpisodesPidGenreGroupsIndexHandler = defineHandler({
  param: v.object({ pid: v.string() }),
  response: NitroSchema,
})

export const getV1ImagesPidHandler = defineHandler({
  param: v.object({ pid: v.string() }),
  response: NitroSchema,
})

export const getV1MasterBrandsMbidHandler = defineHandler({
  param: v.object({ mbid: v.string() }),
  response: NitroSchema,
})

export const getV1PromotionsPidHandler = defineHandler({
  param: v.object({ pid: v.string() }),
  response: NitroSchema,
})

export const getVersionsHandler = defineHandler({
  query: v.object({
    availability: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('available')),
      ),
    ),
    descendants_of: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    media_set: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 300 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(300),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    partner_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    partner_pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.optional(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
            's0000001',
          ),
        ),
      ),
    ),
    payment_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['free', 'bbcstore', 'uscansvod'])),
      ),
    ),
    pid: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
        ),
      ),
    ),
    embargoed: v.optional(v.picklist(['include', 'exclude', 'only'])),
  }),
  response: NitroSchema,
})
