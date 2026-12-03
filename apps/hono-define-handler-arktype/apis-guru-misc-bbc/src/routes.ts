import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorModelSchema = type({
  'fault?': type({ 'detail?': type({ 'errorcode?': 'string' }), 'faultString?': 'string' }),
})

export type ErrorModel = typeof ErrorModelSchema.infer

export const DateRangeSchema = type({
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type DateRange = typeof DateRangeSchema.infer

export const AccurateProgrammeTimeSchema = DateRangeSchema

export type AccurateProgrammeTime = typeof AccurateProgrammeTimeSchema.infer

export const BroadcastTimeSchema = type(DateRangeSchema).and(
  type({
    'duration?': type('string').and(
      /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
    ),
    '+': 'delete',
  }),
)

export type BroadcastTime = typeof BroadcastTimeSchema.infer

export const AccurateTimeSchema = BroadcastTimeSchema

export type AccurateTime = typeof AccurateTimeSchema.infer

export const ActualStartSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ActualStart = typeof ActualStartSchema.infer

export const AdvertisingAllowedSchema = type('string').and(/[a-z0-9_]+/)

export type AdvertisingAllowed = typeof AdvertisingAllowedSchema.infer

export const AffectedBySchema = type({
  'filter?': type(
    type({
      description: 'string',
      'filter?': type(type({ description: 'string', name: 'string', '+': 'reject' })).array(),
      name: 'string',
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type AffectedBy = typeof AffectedBySchema.infer

export const AlternateImagesMixinSchema = type({
  alternate_images: type({
    'alternate_image?': type(
      type({
        alternate_images: type({
          'alternate_image?': type(
            type({ 'href?': 'string', template_url: 'string', 'type?': 'string', '+': 'reject' }),
          ).array(),
          '+': 'reject',
        }),
        'href?': 'string',
        template_url: 'string',
        'type?': 'string',
        '+': 'reject',
      }),
    ).array(),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AlternateImagesMixin = typeof AlternateImagesMixinSchema.infer

export const PidSchema = type('string').and(/([a-z0-9\.\-]+|.*PID.*)/)

export type Pid = typeof PidSchema.infer

export const TitleSchema = type('string')

export type Title = typeof TitleSchema.infer

export const ContainersTitleSchema = type('string')

export type ContainersTitle = typeof ContainersTitleSchema.infer

export const PresentationTitleSchema = type('string')

export type PresentationTitle = typeof PresentationTitleSchema.infer

export const AncestorTitlesSchema = type({
  'brand?': type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' }),
  'episode?': type({
    'brand?': type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' }),
    'containers_title?': ContainersTitleSchema,
    'episode?': type({
      'containers_title?': ContainersTitleSchema,
      pid: PidSchema,
      'presentation_title?': PresentationTitleSchema,
      'title?': TitleSchema,
      '+': 'reject',
    }),
    pid: PidSchema,
    'presentation_title?': PresentationTitleSchema,
    'series?': type(
      type(type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' })).array(),
    ).and(type('unknown[] <= 5')),
    'title?': TitleSchema,
    '+': 'reject',
  }),
  'series?': type(type(type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' })).array()).and(
    type('unknown[] <= 5'),
  ),
  '+': 'reject',
})

export type AncestorTitles = typeof AncestorTitlesSchema.infer

export const ReferenceAttributesSchema = type({
  href: 'string',
  result_type: 'string',
  '+': 'reject',
})

export type ReferenceAttributes = typeof ReferenceAttributesSchema.infer

export const ReferenceSchema = type(ReferenceAttributesSchema).and(
  type({ 'href_deprecated?': 'boolean', 'result_type_deprecated?': 'boolean', '+': 'delete' }),
)

export type Reference = typeof ReferenceSchema.infer

export const AncestorsSchema = ReferenceSchema

export type Ancestors = typeof AncestorsSchema.infer

export const AncestorsTitlesSchema = type({
  'brand?': type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' }),
  'episode?': type({
    'brand?': type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' }),
    'containers_title?': ContainersTitleSchema,
    'episode?': type({
      'containers_title?': ContainersTitleSchema,
      pid: PidSchema,
      'presentation_title?': PresentationTitleSchema,
      'title?': TitleSchema,
      '+': 'reject',
    }),
    pid: PidSchema,
    'presentation_title?': PresentationTitleSchema,
    'series?': type(
      type(type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' })).array(),
    ).and(type('unknown[] <= 5')),
    'title?': TitleSchema,
    '+': 'reject',
  }),
  'series?': type(type(type({ pid: PidSchema, 'title?': TitleSchema, '+': 'reject' })).array()).and(
    type('unknown[] <= 5'),
  ),
  '+': 'reject',
})

export type AncestorsTitles = typeof AncestorsTitlesSchema.infer

export const PidReferenceSchema = type({
  'href?': 'string',
  pid: PidSchema,
  'position?': 'number.integer',
  result_type: 'string',
  '+': 'reject',
})

export type PidReference = typeof PidReferenceSchema.infer

export const MediaProfileGroupSchema = type({
  '#text?': 'string',
  'context?': 'string',
  'pid?': PidSchema,
  'platform?': 'string',
  'territory?': 'string',
  'transport?': 'string',
  '+': 'reject',
})

export type MediaProfileGroup = typeof MediaProfileGroupSchema.infer

export const MediaProfileGroupsSchema = type({
  'media_profile_group?': type(MediaProfileGroupSchema).array(),
  '+': 'reject',
})

export type MediaProfileGroups = typeof MediaProfileGroupsSchema.infer

export const ServiceReferenceSchema = type({
  href: 'string',
  result_type: 'string',
  sid: 'string',
  '+': 'reject',
})

export type ServiceReference = typeof ServiceReferenceSchema.infer

export const AvailabilityDebugSchema = type({
  availability_of: PidReferenceSchema,
  'media_profile_groups?': MediaProfileGroupsSchema,
  'service?': ServiceReferenceSchema,
  'territory?': 'string',
  '+': 'reject',
})

export type AvailabilityDebug = typeof AvailabilityDebugSchema.infer

export const AvailabilityOfSchema = type({
  href: 'string',
  pid: PidSchema,
  result_type: 'string',
  'type?': 'string',
  '+': 'reject',
})

export type AvailabilityOf = typeof AvailabilityOfSchema.infer

export const AvailabilityTypeSchema = type("'ondemand' | 'simulcast' | 'webcast'")

export type AvailabilityType = typeof AvailabilityTypeSchema.infer

export const MediaSetSchema = type('string')

export type MediaSet = typeof MediaSetSchema.infer

export const RevocationStatusSchema = type('string')

export type RevocationStatus = typeof RevocationStatusSchema.infer

export const ScheduledTimeSchema = type({
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type ScheduledTime = typeof ScheduledTimeSchema.infer

export const StatusSchema = type('string')

export type Status = typeof StatusSchema.infer

export const AvailabilitySchema = type({
  'accurate_programme_time?': DateRangeSchema,
  'actual_start?': ActualStartSchema,
  'availability-debug?': AvailabilityDebugSchema,
  'availability_of?': type(AvailabilityOfSchema).array(),
  availability_type: AvailabilityTypeSchema,
  'media_availability_time?': DateRangeSchema,
  'media_set?': type(MediaSetSchema).array(),
  'revocation_status?': RevocationStatusSchema,
  'scheduled_time?': ScheduledTimeSchema,
  status: StatusSchema,
  '+': 'reject',
})

export type Availability = typeof AvailabilitySchema.infer

export const AvailabilityMixinSchema = type({
  'availability?': type(
    type({
      status: StatusSchema,
      version_types: type({
        version_type: type(
          type(
            type({
              'end?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'id?': 'string',
              'start?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              version_type: type(
                type(
                  type({
                    'availability?': type(
                      type({
                        status: StatusSchema,
                        version_types: type({
                          version_type: type(
                            type(
                              type({
                                'end?': type(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                                'id?': 'string',
                                'start?': type(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                                version_type: type(
                                  type(
                                    type({
                                      'end?': type(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                      'id?': 'string',
                                      'start?': type(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                      '+': 'reject',
                                    }),
                                  ).array(),
                                ).and(type('unknown[] >= 1')),
                                '+': 'reject',
                              }),
                            ).array(),
                          ).and(type('unknown[] >= 1')),
                          '+': 'reject',
                        }),
                        '+': 'reject',
                      }),
                    ).array(),
                    'end?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'id?': 'string',
                    'start?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    '+': 'reject',
                  }),
                ).array(),
              ).and(type('unknown[] >= 1')),
              '+': 'reject',
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
        '+': 'reject',
      }),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type AvailabilityMixin = typeof AvailabilityMixinSchema.infer

export const AvailableMediaSetsSchema = type({
  'media_sets?': type({
    media_set: type(
      type(
        type({
          '#text?': 'string',
          'media_sets?': type({
            media_set: type(type(type({ '#text?': 'string', '+': 'reject' })).array()).and(
              type('unknown[] >= 1'),
            ),
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      ).array(),
    ).and(type('unknown[] >= 1')),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AvailableMediaSets = typeof AvailableMediaSetsSchema.infer

export const AvailableVersionsMediaSetsSchema = type({
  'media_sets?': type({
    media_set: type(
      type(
        type({
          'actual_start?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          name: 'string',
          'territories?': type({
            'media_sets?': type({
              media_set: type(
                type(
                  type({
                    'actual_start?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    name: 'string',
                    'territories?': type({ 'territory?': 'string[]', '+': 'reject' }),
                    '+': 'reject',
                  }),
                ).array(),
              ).and(type('unknown[] >= 1')),
              '+': 'reject',
            }),
            'territory?': 'string[]',
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      ).array(),
    ).and(type('unknown[] >= 1')),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AvailableVersionsMediaSets = typeof AvailableVersionsMediaSetsSchema.infer

export const AvailableMixinsSchema = type({
  availabilities: type({
    availabilities: type({
      availability: type(
        type(
          type({
            'accurate_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'accurate_start?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            available_versions_media_sets: AvailableVersionsMediaSetsSchema,
            'media_availability_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'media_availability_start?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'payment_type?': 'string',
            'scheduled_end?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'scheduled_start?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'status?': 'string',
            'type?': 'string',
            '+': 'reject',
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
      'type?': 'string',
      '+': 'reject',
    }),
    availability: type(
      type(
        type({
          'accurate_end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'accurate_start?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          available_versions_media_sets: AvailableVersionsMediaSetsSchema,
          'media_availability_end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'media_availability_start?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'payment_type?': 'string',
          'scheduled_end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'scheduled_start?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'status?': 'string',
          'type?': 'string',
          '+': 'reject',
        }),
      ).array(),
    ).and(type('unknown[] >= 1')),
    'type?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AvailableMixins = typeof AvailableMixinsSchema.infer

export const WarningItemsSchema = type({
  'warning?': type(
    type({
      '#text?': 'string',
      'short_description?': 'string',
      'warning?': type(
        type({
          '#text?': 'string',
          'short_description?': 'string',
          'warning_code?': 'string',
          '+': 'reject',
        }),
      ).array(),
      'warning_code?': 'string',
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type WarningItems = typeof WarningItemsSchema.infer

export const WarningTextsSchema = type({
  'warning_text?': type(
    type({
      '#text?': 'string',
      'length?': 'string',
      'warning_text?': type(
        type({ '#text?': 'string', 'length?': 'string', '+': 'reject' }),
      ).array(),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type WarningTexts = typeof WarningTextsSchema.infer

export const GuidanceWarningsSchema = type({
  'warnings?': type({
    'warning_items?': WarningItemsSchema,
    'warning_texts?': WarningTextsSchema,
    'warnings?': type({
      'warning_items?': WarningItemsSchema,
      'warning_texts?': WarningTextsSchema,
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type GuidanceWarnings = typeof GuidanceWarningsSchema.infer

export const AvailableVersionsElementSchema = type({
  'version?': type(
    type({
      'available_mixins?': AvailableMixinsSchema,
      'competition_warning?': 'boolean',
      'duration?': type('string').and(
        /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
      ),
      'guidance_warnings?': GuidanceWarningsSchema,
      'pid?': PidSchema,
      types: type(type(type({ 'type?': 'string[]', '+': 'reject' })).array()).and(
        type('unknown[] >= 1'),
      ),
      'version?': type(
        type({
          'available_mixins?': AvailableMixinsSchema,
          'competition_warning?': 'boolean',
          'duration?': type('string').and(
            /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
          ),
          'guidance_warnings?': GuidanceWarningsSchema,
          'pid?': PidSchema,
          types: type(type(type({ 'type?': 'string[]', '+': 'reject' })).array()).and(
            type('unknown[] >= 1'),
          ),
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type AvailableVersionsElement = typeof AvailableVersionsElementSchema.infer

export const AvailableSimulcastsSchema = type({
  available: 'number.integer',
  available_versions_element: AvailableVersionsElementSchema,
  '+': 'reject',
})

export type AvailableSimulcasts = typeof AvailableSimulcastsSchema.infer

export const AvailableVersionsSchema = type({
  available: 'number.integer',
  available_versions_element: AvailableVersionsElementSchema,
  '+': 'reject',
})

export type AvailableVersions = typeof AvailableVersionsSchema.infer

export const AvailableWebcastsSchema = type({
  available: 'number.integer',
  available_versions_element: AvailableVersionsElementSchema,
  '+': 'reject',
})

export type AvailableWebcasts = typeof AvailableWebcastsSchema.infer

export const ContributionsMixinContributorNameSchema = type({
  name: type({
    'family?': 'string',
    'given?': 'string',
    name: type({
      'family?': 'string',
      'given?': 'string',
      'presentation?': 'string',
      'title?': 'string',
      '+': 'reject',
    }),
    'presentation?': 'string',
    'title?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ContributionsMixinContributorName = typeof ContributionsMixinContributorNameSchema.infer

export const TypeSchema = type('string')

export type Type = typeof TypeSchema.infer

export const ContributionsMixinContributorSchema = type({
  contributor: type({
    'contributions_mixin_contributor_name?': ContributionsMixinContributorNameSchema,
    contributor: type({
      'contributions_mixin_contributor_name?': ContributionsMixinContributorNameSchema,
      'href?': 'string',
      'type?': TypeSchema,
      '+': 'reject',
    }),
    'href?': 'string',
    'type?': TypeSchema,
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ContributionsMixinContributor = typeof ContributionsMixinContributorSchema.infer

export const ContributionsMixinContributionSchema = type({
  contribution: type({
    'character_name?': 'string',
    contribution: type({
      'character_name?': 'string',
      'contributions_mixin_contributor?': ContributionsMixinContributorSchema,
      'credit_role?': type({ '#text?': 'string', 'id?': 'string', '+': 'reject' }),
      '+': 'reject',
    }),
    'contributions_mixin_contributor?': ContributionsMixinContributorSchema,
    'credit_role?': type({ '#text?': 'string', 'id?': 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ContributionsMixinContribution = typeof ContributionsMixinContributionSchema.infer

export const ContributionsMixinSchema = type({
  contributions: type({
    contributions: type({
      'contributions_mixin_contribution?': type(ContributionsMixinContributionSchema).array(),
      'href?': 'string',
      '+': 'reject',
    }),
    'contributions_mixin_contribution?': type(ContributionsMixinContributionSchema).array(),
    'href?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ContributionsMixin = typeof ContributionsMixinSchema.infer

export const EmbargoedSchema = type("'true' | 'false'")

export type Embargoed = typeof EmbargoedSchema.infer

export const ExpectedChildCountSchema = type('number.integer')

export type ExpectedChildCount = typeof ExpectedChildCountSchema.infer

export const GenreSchema = type({
  '#text?': 'string',
  'id?': 'string',
  'type?': 'string',
  '+': 'reject',
})

export type Genre = typeof GenreSchema.infer

export const GenreGroupSchema = type({
  genres: type({ 'genre?': type(GenreSchema).array(), '+': 'reject' }),
  'id?': 'string',
  'type?': 'string',
  '+': 'reject',
})

export type GenreGroup = typeof GenreGroupSchema.infer

export const GenreGroupingsTypeSchema = type({
  'genre_group?': type(GenreGroupSchema).array(),
  '+': 'reject',
})

export type GenreGroupingsType = typeof GenreGroupingsTypeSchema.infer

export const IdentifierSchema = type({
  '#text?': 'string',
  'authority?': 'string',
  'type?': 'string',
  '+': 'reject',
})

export type Identifier = typeof IdentifierSchema.infer

export const IdentifiersSchema = type({
  identifier: type(type(IdentifierSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
})

export type Identifiers = typeof IdentifiersSchema.infer

export const DeprecationAttributesSchema = type({
  deprecated: 'boolean',
  deprecated_since: type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  replaced_by: 'string',
  '+': 'reject',
})

export type DeprecationAttributes = typeof DeprecationAttributesSchema.infer

export const ImageLinkSchema = type({
  image: type(DeprecationAttributesSchema).or(
    type({
      image: type({ 'pid?': PidSchema, template_url: 'string', '+': 'reject' }),
      'pid?': PidSchema,
      template_url: 'string',
    }),
  ),
  '+': 'reject',
})

export type ImageLink = typeof ImageLinkSchema.infer

export const ImagesMixinSchema = type({
  images: type({
    'image?': type({
      'href?': 'string',
      images: type({
        'image?': type({
          'href?': 'string',
          'inherited_from?': type({ 'href?': 'string', 'result_type?': 'string', '+': 'reject' }),
          template_url: 'string',
          'type?': 'string',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
      'inherited_from?': type({ 'href?': 'string', 'result_type?': 'string', '+': 'reject' }),
      template_url: 'string',
      'type?': 'string',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ImagesMixin = typeof ImagesMixinSchema.infer

export const IsEmbeddableSchema = type('boolean')

export type IsEmbeddable = typeof IsEmbeddableSchema.infer

export const MidSchema = type('string')

export type Mid = typeof MidSchema.infer

export const MasterBrandLinkSchema = type({
  master_brand: type({
    href: 'string',
    master_brand: type({ href: 'string', mid: MidSchema, result_type: 'string', '+': 'reject' }),
    mid: MidSchema,
    result_type: 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type MasterBrandLink = typeof MasterBrandLinkSchema.infer

export const PreviousNextMixinSchema = type({
  previous_next: type({
    'next?': ReferenceSchema,
    'previous?': ReferenceSchema,
    previous_next: type({ 'next?': ReferenceSchema, 'previous?': ReferenceSchema, '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type PreviousNextMixin = typeof PreviousNextMixinSchema.infer

export const FormatSchema = type({ '#text?': 'string', 'format_id?': 'string', '+': 'reject' })

export type Format = typeof FormatSchema.infer

export const ProgrammeFormatsSchema = type({
  format: type(type(FormatSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
})

export type ProgrammeFormats = typeof ProgrammeFormatsSchema.infer

export const ProgrammeTypeSchema = type({ value: 'string', '+': 'reject' })

export type ProgrammeType = typeof ProgrammeTypeSchema.infer

export const IsExternalSchema = type('boolean')

export type IsExternal = typeof IsExternalSchema.infer

export const PositionSchema = type('number.integer')

export type Position = typeof PositionSchema.infer

export const LongSchema = type('string')

export type Long = typeof LongSchema.infer

export const MediumSchema = type('string')

export type Medium = typeof MediumSchema.infer

export const ShortSchema = type('string')

export type Short = typeof ShortSchema.infer

export const SynopsesSchema = type({
  'long?': LongSchema,
  'medium?': MediumSchema,
  'short?': ShortSchema,
  '+': 'reject',
})

export type Synopses = typeof SynopsesSchema.infer

export const UriSchema = type('string')

export type Uri = typeof UriSchema.infer

export const RelatedLinkSchema = type({
  'availability?': type({
    'end?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'start?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    '+': 'reject',
  }),
  'is_external?': IsExternalSchema,
  pid: PidSchema,
  'position?': PositionSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  'type?': TypeSchema,
  'uri?': UriSchema,
  '+': 'reject',
})

export type RelatedLink = typeof RelatedLinkSchema.infer

export const RelatedLinksSchema = type({
  'related_link?': type(RelatedLinkSchema).array(),
  '+': 'reject',
})

export type RelatedLinks = typeof RelatedLinksSchema.infer

export const ReleaseDateGroupSchema = type({
  'release_date?': type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  'release_year?': type('string').and(/[0-9]{4}/),
  'release_year_month?': type('string').and(/[0-9]{4}-[0-9]{2}/),
  '+': 'reject',
})

export type ReleaseDateGroup = typeof ReleaseDateGroupSchema.infer

export const UpdatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type UpdatedTime = typeof UpdatedTimeSchema.infer

export const BrandSchema = type({
  'alternate_images_mixin?': AlternateImagesMixinSchema,
  'availability_mixin?': AvailabilityMixinSchema,
  'contributions_mixin?': ContributionsMixinSchema,
  embargoed: EmbargoedSchema,
  'expected_child_count?': ExpectedChildCountSchema,
  'franchises?': ReferenceSchema,
  'genre_groupings?': GenreGroupingsTypeSchema,
  'identifiers?': IdentifiersSchema,
  'image_link?': ImageLinkSchema,
  'images_mixin?': ImagesMixinSchema,
  'is_embeddable?': IsEmbeddableSchema,
  'items_for?': ReferenceSchema,
  'master_brand_link?': MasterBrandLinkSchema,
  partner: PidSchema,
  pid: PidSchema,
  'previous_next_mixin?': PreviousNextMixinSchema,
  'programme_formats?': ProgrammeFormatsSchema,
  'programme_type?': ProgrammeTypeSchema,
  'related_links?': RelatedLinksSchema,
  'release_date_group?': ReleaseDateGroupSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  updated_time: UpdatedTimeSchema,
  'uri?': UriSchema,
  '+': 'reject',
})

export type Brand = typeof BrandSchema.infer

export const IdSchema = type({
  '#text?': 'string',
  'authority?': 'string',
  'type?': 'string',
  '+': 'reject',
})

export type Id = typeof IdSchema.infer

export const IdsSchema = type({
  id: type(type(IdSchema).array()).and(type('unknown[] >= 1')),
  '+': 'reject',
})

export type Ids = typeof IdsSchema.infer

export const IsAudioDescribedSchema = type('boolean')

export type IsAudioDescribed = typeof IsAudioDescribedSchema.infer

export const IsBlankedSchema = type('boolean')

export type IsBlanked = typeof IsBlankedSchema.infer

export const IsCriticalSchema = type('boolean')

export type IsCritical = typeof IsCriticalSchema.infer

export const IsRepeatSchema = type('boolean')

export type IsRepeat = typeof IsRepeatSchema.infer

export const IsSimulcastSchema = type('boolean')

export type IsSimulcast = typeof IsSimulcastSchema.infer

export const TxTimeSchema = type({
  'credits_showing?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type TxTime = typeof TxTimeSchema.infer

export const BroadcastSchema = type({
  'ancestor_titles?': AncestorTitlesSchema,
  'ancestors_titles?': AncestorsTitlesSchema,
  'broadcast_of?': type(PidReferenceSchema).array(),
  'identifiers?': IdentifiersSchema,
  'ids?': IdsSchema,
  'image_link?': ImageLinkSchema,
  'images_mixin?': ImagesMixinSchema,
  'is_audio_described?': IsAudioDescribedSchema,
  'is_blanked?': IsBlankedSchema,
  'is_critical?': IsCriticalSchema,
  'is_repeat?': IsRepeatSchema,
  'is_simulcast?': IsSimulcastSchema,
  partner: PidSchema,
  pid: PidSchema,
  'published_time?': BroadcastTimeSchema,
  'service?': ServiceReferenceSchema,
  'tx_time?': TxTimeSchema,
  'updated_time?': UpdatedTimeSchema,
  '+': 'reject',
})

export type Broadcast = typeof BroadcastSchema.infer

export const BroadcastOfSchema = PidReferenceSchema

export type BroadcastOf = typeof BroadcastOfSchema.infer

export const SidSchema = type('string').and(/[a-z0-9A-Z_\.\-]+/)

export type Sid = typeof SidSchema.infer

export const BroadcasterSchema = type({
  href: 'string',
  result_type: 'string',
  sid: SidSchema,
  '+': 'reject',
})

export type Broadcaster = typeof BroadcasterSchema.infer

export const CaptionSchema = type('string')

export type Caption = typeof CaptionSchema.infer

export const CatalogueNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type CatalogueNumber = typeof CatalogueNumberSchema.infer

export const MusicCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))

export type MusicCode = typeof MusicCodeSchema.infer

export const OffsetInSchema = type({
  href: 'string',
  'offset?': 'number.integer',
  'position?': 'number',
  programme: PidSchema,
  version: PidSchema,
  '+': 'reject',
})

export type OffsetIn = typeof OffsetInSchema.infer

export const OffsetsSchema = type({ 'offset_in?': type(OffsetInSchema).array(), '+': 'reject' })

export type Offsets = typeof OffsetsSchema.infer

export const PlayedInLinksSchema = type({
  'played_in?': type({
    'href?': 'string',
    'played_in?': type({ 'href?': 'string', 'result_type?': 'string', '+': 'reject' }),
    'result_type?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type PlayedInLinks = typeof PlayedInLinksSchema.infer

export const PlayEventSchema = type({
  'offset?': 'number.integer',
  pid: PidSchema,
  'played_in_links?': type(PlayedInLinksSchema).array(),
  'position?': 'number',
  'synopses?': SynopsesSchema,
  'title?': 'string',
  '+': 'reject',
})

export type PlayEvent = typeof PlayEventSchema.infer

export const PlayEventsSchema = type({
  'play_event?': type(PlayEventSchema).array(),
  '+': 'reject',
})

export type PlayEvents = typeof PlayEventsSchema.infer

export const PublisherSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Publisher = typeof PublisherSchema.infer

export const RecordLabelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type RecordLabel = typeof RecordLabelSchema.infer

export const RecordingDateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type RecordingDate = typeof RecordingDateSchema.infer

export const ReleaseTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ReleaseTitle = typeof ReleaseTitleSchema.infer

export const SnippetUrlSchema = type('string')

export type SnippetUrl = typeof SnippetUrlSchema.infer

export const SourceMediaSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type SourceMedia = typeof SourceMediaSchema.infer

export const TrackNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))

export type TrackNumber = typeof TrackNumberSchema.infer

export const TrackSideSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))

export type TrackSide = typeof TrackSideSchema.infer

export const ItemSchema = type({
  'catalogue_number?': CatalogueNumberSchema,
  'contributions_mixin?': ContributionsMixinSchema,
  'duration?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'identifiers?': IdentifiersSchema,
  'ids?': IdsSchema,
  'images_mixin?': ImagesMixinSchema,
  'item_of?': ReferenceSchema,
  'music_code?': MusicCodeSchema,
  'offsets?': OffsetsSchema,
  partner: PidSchema,
  pid: PidSchema,
  'play_events?': PlayEventsSchema,
  'publisher?': PublisherSchema,
  'record_label?': RecordLabelSchema,
  'recording_date?': RecordingDateSchema,
  'release_title?': ReleaseTitleSchema,
  'snippet_url?': SnippetUrlSchema,
  'source_media?': SourceMediaSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  'track_number?': TrackNumberSchema,
  'track_side?': TrackSideSchema,
  'type?': 'string',
  'updated_time?': UpdatedTimeSchema,
  '+': 'reject',
})

export type Item = typeof ItemSchema.infer

export const ChapterSchema = ItemSchema

export type Chapter = typeof ChapterSchema.infer

export const DeprecatedReferenceElementSchema = type(ReferenceAttributesSchema).and(
  DeprecationAttributesSchema,
)

export type DeprecatedReferenceElement = typeof DeprecatedReferenceElementSchema.infer

export const GenreGroupsTypeSchema = type(DeprecatedReferenceElementSchema).and(
  type({ 'genre_group?': type(GenreGroupSchema).array(), '+': 'delete' }),
)

export type GenreGroupsType = typeof GenreGroupsTypeSchema.infer

export const MediaTypeSchema = type("'Video' | 'Audio'")

export type MediaType = typeof MediaTypeSchema.infer

export const OriginalVersionDurationSchema = type({
  'version?': type({
    'duration?': type('string').and(
      /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
    ),
    href: 'string',
    pid: PidSchema,
    'version?': type({
      'duration?': type('string').and(
        /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
      ),
      href: 'string',
      pid: PidSchema,
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type OriginalVersionDuration = typeof OriginalVersionDurationSchema.infer

export const VersionAvailabilitySchema = type({
  availability: type({
    availability: type({
      'availability_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'availability_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      available_media_sets: AvailableMediaSetsSchema,
      'status?': 'string',
      '+': 'reject',
    }),
    'availability_end?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'availability_start?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    available_media_sets: AvailableMediaSetsSchema,
    'status?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type VersionAvailability = typeof VersionAvailabilitySchema.infer

export const VersionAvailabilityMixinSchema = type({
  'version?': type(
    type({
      'availabilities?': type(
        type({
          version_availability: type(type(VersionAvailabilitySchema).array()).and(
            type('unknown[] >= 1'),
          ),
          '+': 'reject',
        }),
      ).array(),
      'competition_warning?': 'string',
      'duration?': type('string').and(
        /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
      ),
      'guidance_warnings?': GuidanceWarningsSchema,
      'pid?': PidSchema,
      types: type(type(type({ 'type?': 'string[]', '+': 'reject' })).array()).and(
        type('unknown[] >= 1'),
      ),
      'version?': type(
        type({
          'availabilities?': type(
            type({
              version_availability: type(type(VersionAvailabilitySchema).array()).and(
                type('unknown[] >= 1'),
              ),
              '+': 'reject',
            }),
          ).array(),
          'competition_warning?': 'string',
          'duration?': type('string').and(
            /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
          ),
          'guidance_warnings?': GuidanceWarningsSchema,
          'pid?': PidSchema,
          types: type(type(type({ 'type?': 'string[]', '+': 'reject' })).array()).and(
            type('unknown[] >= 1'),
          ),
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type VersionAvailabilityMixin = typeof VersionAvailabilityMixinSchema.infer

export const VersionsSchema = type({
  available: 'number.integer',
  version_availability_mixin: VersionAvailabilityMixinSchema,
  '+': 'reject',
})

export type Versions = typeof VersionsSchema.infer

export const VersionsMixinSchema = type({
  'available_simulcasts?': AvailableSimulcastsSchema,
  'available_versions?': AvailableVersionsSchema,
  'available_webcasts?': AvailableWebcastsSchema,
  'versions?': type(VersionsSchema).array(),
  '+': 'reject',
})

export type VersionsMixin = typeof VersionsMixinSchema.infer

export const ClipSchema = type({
  advertising_allowed: AdvertisingAllowedSchema,
  'alternate_images_mixin?': AlternateImagesMixinSchema,
  'ancestor_titles?': AncestorTitlesSchema,
  'ancestors?': ReferenceSchema,
  'ancestors_titles?': AncestorsTitlesSchema,
  'availability_mixin?': AvailabilityMixinSchema,
  'caption?': CaptionSchema,
  'clip_of?': PidReferenceSchema,
  'contributions_mixin?': ContributionsMixinSchema,
  embargoed: EmbargoedSchema,
  'genre_groupings?': GenreGroupingsTypeSchema,
  'genre_groups?': GenreGroupsTypeSchema,
  'identifiers?': IdentifiersSchema,
  'image_link?': ImageLinkSchema,
  'images_mixin?': ImagesMixinSchema,
  'is_embeddable?': IsEmbeddableSchema,
  'items_for?': ReferenceSchema,
  'master_brand_link?': MasterBrandLinkSchema,
  'media_type?': MediaTypeSchema,
  'original_version_duration?': OriginalVersionDurationSchema,
  partner: PidSchema,
  pid: PidSchema,
  'previous_next_mixin?': PreviousNextMixinSchema,
  'programme_formats?': ProgrammeFormatsSchema,
  'related_links?': RelatedLinksSchema,
  'release_date_group?': ReleaseDateGroupSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  updated_time: UpdatedTimeSchema,
  'uri?': UriSchema,
  'versions_mixin?': VersionsMixinSchema,
  '+': 'reject',
})

export type Clip = typeof ClipSchema.infer

export const ClipOfSchema = PidReferenceSchema

export type ClipOf = typeof ClipOfSchema.infer

export const CodeSchema = type('string')

export type Code = typeof CodeSchema.infer

export const ForProgrammeSchema = type({ 'href?': 'string', '+': 'reject' })

export type ForProgramme = typeof ForProgrammeSchema.infer

export const ForProgrammesSchema = type({
  'for_programme?': type(ForProgrammeSchema).array(),
  '+': 'reject',
})

export type ForProgrammes = typeof ForProgrammesSchema.infer

export const ScheduledSchema = type({
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type Scheduled = typeof ScheduledSchema.infer

export const UrlKeySchema = type('string')

export type UrlKey = typeof UrlKeySchema.infer

export const GroupBodySchema = type({
  'alternate_images_mixin?': AlternateImagesMixinSchema,
  embargoed: EmbargoedSchema,
  'for_programmes?': ForProgrammesSchema,
  'identifiers?': IdentifiersSchema,
  'ids?': IdsSchema,
  'images_mixin?': ImagesMixinSchema,
  'master_brand_link?': MasterBrandLinkSchema,
  partner: PidSchema,
  pid: PidSchema,
  'related_links?': RelatedLinksSchema,
  'scheduled?': ScheduledSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  updated_time: UpdatedTimeSchema,
  'url_key?': UrlKeySchema,
  '+': 'reject',
})

export type GroupBody = typeof GroupBodySchema.infer

export const CollectionSchema = GroupBodySchema

export type Collection = typeof CollectionSchema.infer

export const CompetitionWarningSchema = type('boolean')

export type CompetitionWarning = typeof CompetitionWarningSchema.infer

export const ContextSchema = type({
  'cascades_to_descendants?': 'boolean',
  'href?': 'string',
  pid: PidSchema,
  result_type: 'string',
  '+': 'reject',
})

export type Context = typeof ContextSchema.infer

export const ContributorNameSchema = type({
  name: type({
    'family?': 'string',
    'given?': 'string',
    'lang?': 'string',
    name: type({
      'family?': 'string',
      'given?': 'string',
      'lang?': 'string',
      'presentation?': 'string',
      'title?': 'string',
      '+': 'reject',
    }),
    'presentation?': 'string',
    'title?': 'string',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ContributorName = typeof ContributorNameSchema.infer

export const ContributorToSchema = type({ href: 'string', result_type: 'string', '+': 'reject' })

export type ContributorTo = typeof ContributorToSchema.infer

export const DisambiguationSchema = type('string')

export type Disambiguation = typeof DisambiguationSchema.infer

export const ContributorSchema = type({
  'contributor_name?': ContributorNameSchema,
  'contributor_to?': type(ContributorToSchema).array(),
  'disambiguation?': DisambiguationSchema,
  'href?': 'string',
  'identifiers?': IdentifiersSchema,
  'ids?': IdsSchema,
  partner: PidSchema,
  pid: PidSchema,
  'type?': TypeSchema,
  '+': 'reject',
})

export type Contributor = typeof ContributorSchema.infer

export const CreditsTimeSchema = type({
  'squeeze_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'squeeze_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type CreditsTime = typeof CreditsTimeSchema.infer

export const DatumSchema = type('string')

export type Datum = typeof DatumSchema.infer

export const DataSchema = type({ 'datum?': DatumSchema, '+': 'reject' })

export type Data = typeof DataSchema.infer

export const DateRange2Schema = DateRangeSchema

export type DateRange2 = typeof DateRange2Schema.infer

export const DependencyOnSchema = type({ 'filter?': 'string', 'value?': 'string', '+': 'reject' })

export type DependencyOn = typeof DependencyOnSchema.infer

export const DeprecatedSchema = type({
  deprecated_since: type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  name: 'string',
  'replaced_by?': 'string',
  'replacement_type?': 'string',
  type: 'string',
  '+': 'reject',
})

export type Deprecated = typeof DeprecatedSchema.infer

export const DeprecationsSchema = type({
  'deprecated?': type(DeprecatedSchema).array(),
  '+': 'reject',
})

export type Deprecations = typeof DeprecationsSchema.infer

export const DescriptionSchema = type('string')

export type Description = typeof DescriptionSchema.infer

export const DimensionsSchema = type({
  'height?': 'number.integer',
  'width?': 'number.integer',
  '+': 'reject',
})

export type Dimensions = typeof DimensionsSchema.infer

export const EndSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type End = typeof EndSchema.infer

export const EndTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type EndTime = typeof EndTimeSchema.infer

export const HasGuidanceSchema = type('boolean')

export type HasGuidance = typeof HasGuidanceSchema.infer

export const IsStackedSchema = type('boolean')

export type IsStacked = typeof IsStackedSchema.infer

export const EpisodeSchema = type({
  advertising_allowed: AdvertisingAllowedSchema,
  'alternate_images_mixin?': AlternateImagesMixinSchema,
  'ancestor_titles?': AncestorTitlesSchema,
  'ancestors?': ReferenceSchema,
  'ancestors_titles?': AncestorsTitlesSchema,
  'availability_mixin?': AvailabilityMixinSchema,
  'contributions_mixin?': ContributionsMixinSchema,
  embargoed: EmbargoedSchema,
  'episode_of?': PidReferenceSchema,
  'genre_groupings?': GenreGroupingsTypeSchema,
  'genre_groups?': GenreGroupsTypeSchema,
  'has_guidance?': HasGuidanceSchema,
  'identifiers?': IdentifiersSchema,
  'image_link?': ImageLinkSchema,
  'images_mixin?': ImagesMixinSchema,
  'is_embeddable?': IsEmbeddableSchema,
  'is_stacked?': IsStackedSchema,
  'items_for?': ReferenceSchema,
  'master_brand_link?': MasterBrandLinkSchema,
  'media_type?': MediaTypeSchema,
  'original_version_duration?': OriginalVersionDurationSchema,
  partner: PidSchema,
  pid: PidSchema,
  'presentation_title?': PresentationTitleSchema,
  'previous_next_mixin?': PreviousNextMixinSchema,
  'programme_formats?': ProgrammeFormatsSchema,
  'programme_type?': ProgrammeTypeSchema,
  'related_links?': RelatedLinksSchema,
  'release_date_group?': ReleaseDateGroupSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  updated_time: UpdatedTimeSchema,
  'uri?': UriSchema,
  'versions_mixin?': VersionsMixinSchema,
  '+': 'reject',
})

export type Episode = typeof EpisodeSchema.infer

export const EpisodeOfSchema = PidReferenceSchema

export type EpisodeOf = typeof EpisodeOfSchema.infer

export const ErrorNameSchema = type('string')

export type ErrorName = typeof ErrorNameSchema.infer

export const ExprSchema = type('string')

export type Expr = typeof ExprSchema.infer

export const FormatStringSchema = type('string')

export type FormatString = typeof FormatStringSchema.infer

export const MessageSchema = type('string')

export type Message = typeof MessageSchema.infer

export const RetryableSchema = type('boolean')

export type Retryable = typeof RetryableSchema.infer

export const XqueryVersionSchema = type("'1.0-ml' | '0.9-ml' | '1.0' | 'XSLT'").describe(
  'The XQuery language version.',
)

export type XqueryVersion = typeof XqueryVersionSchema.infer

export const ErrorSchema = type({
  code: CodeSchema,
  data: DataSchema,
  'error-name': ErrorNameSchema,
  expr: ExprSchema,
  'format-string': FormatStringSchema,
  message: MessageSchema,
  retryable: RetryableSchema,
  'xquery-version': XqueryVersionSchema,
  '+': 'reject',
})

export type Error = typeof ErrorSchema.infer

export const ErrorsSchema = type({ 'error?': ErrorSchema, '+': 'reject' })

export type Errors = typeof ErrorsSchema.infer

export const ReleaseStatusTypeSchema = type("'alpha' | 'beta' | 'supported' | 'deprecated'")

export type ReleaseStatusType = typeof ReleaseStatusTypeSchema.infer

export const OptionSchema = type({
  'href?': 'string',
  'release_status?': ReleaseStatusTypeSchema,
  title: 'string',
  value: 'string',
  '+': 'reject',
})

export type Option = typeof OptionSchema.infer

export const ProhibitsSchema = type({
  'filter?': type(type({ name: 'string', '+': 'reject' })).array(),
  'mixin?': type(
    type({
      'filter?': type(type({ name: 'string', '+': 'reject' })).array(),
      'mixin?': type(type({ name: 'string', '+': 'reject' })).array(),
      name: 'string',
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type Prohibits = typeof ProhibitsSchema.infer

export const FilterSchema = type({
  'default?': 'string',
  'depends_on?': 'string',
  'deprecated?': 'boolean',
  'deprecated_since?': type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  'guaranteed_until?': type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  'max_value?': 'number.integer',
  'min_value?': 'number.integer',
  'multiple_values?': 'boolean',
  name: 'string',
  'option?': type(OptionSchema).array(),
  'prefer?': 'string',
  'prohibits?': type(ProhibitsSchema).array(),
  'release_status?': ReleaseStatusTypeSchema,
  'replaced_by?': 'string',
  'required?': 'boolean',
  title: 'string',
  type: 'string',
  '+': 'reject',
})

export type Filter = typeof FilterSchema.infer

export const UnstableFiltersSchema = type({ 'filter?': type(FilterSchema).array(), '+': 'reject' })

export type UnstableFilters = typeof UnstableFiltersSchema.infer

export const FiltersSchema = type({
  'filter?': type(FilterSchema).array(),
  'unstable_filters?': UnstableFiltersSchema,
  '+': 'reject',
})

export type Filters = typeof FiltersSchema.infer

export const MixinSchema = type({
  'affected_by?': type(AffectedBySchema).array(),
  'dependency_on?': type(DependencyOnSchema).array(),
  'depends_on?': 'string',
  'deprecated?': 'boolean',
  'deprecated_since?': type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  'guaranteed_until?': type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  'href?': 'string',
  name: 'string',
  'prohibits?': type(ProhibitsSchema).array(),
  'release_status?': ReleaseStatusTypeSchema,
  'replaced_by?': 'string',
  title: 'string',
  '+': 'reject',
})

export type Mixin = typeof MixinSchema.infer

export const UnstableMixinsSchema = type({ 'mixin?': type(MixinSchema).array(), '+': 'reject' })

export type UnstableMixins = typeof UnstableMixinsSchema.infer

export const MixinsSchema = type({
  'mixin?': type(MixinSchema).array(),
  'unstable_mixins?': UnstableMixinsSchema,
  '+': 'reject',
})

export type Mixins = typeof MixinsSchema.infer

export const SortDirectionSchema = type({
  href: 'string',
  is_default: 'string',
  name: 'string',
  value: 'string',
  '+': 'reject',
})

export type SortDirection = typeof SortDirectionSchema.infer

export const SortSchema = type({
  'deprecated?': 'boolean',
  'deprecated_since?': type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  'guaranteed_until?': type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
  'is_default?': 'string',
  name: 'string',
  'release_status?': ReleaseStatusTypeSchema,
  'replaced_by?': 'string',
  'sort_direction?': type(SortDirectionSchema).array(),
  title: 'string',
  '+': 'reject',
})

export type Sort = typeof SortSchema.infer

export const UnstableSortsSchema = type({ 'sort?': type(SortSchema).array(), '+': 'reject' })

export type UnstableSorts = typeof UnstableSortsSchema.infer

export const SortsSchema = type({
  'sort?': type(SortSchema).array(),
  'unstable_sorts?': UnstableSortsSchema,
  '+': 'reject',
})

export type Sorts = typeof SortsSchema.infer

export const FeedSchema = type({
  'deprecations?': DeprecationsSchema,
  'filters?': FiltersSchema,
  href: 'string',
  'mixins?': MixinsSchema,
  name: 'string',
  rel: 'string',
  'release_status?': ReleaseStatusTypeSchema,
  'sorts?': SortsSchema,
  title: 'string',
  '+': 'reject',
})

export type Feed = typeof FeedSchema.infer

export const FeedsSchema = type({
  'deployment_root?': 'string',
  'deprecations?': DeprecationsSchema,
  'feed?': type(FeedSchema).array(),
  '+': 'reject',
})

export type Feeds = typeof FeedsSchema.infer

export const FocusPointSchema = type({
  'x?': 'number.integer',
  'y?': 'number.integer',
  '+': 'reject',
})

export type FocusPoint = typeof FocusPointSchema.infer

export const FranchiseSchema = GroupBodySchema

export type Franchise = typeof FranchiseSchema.infer

export const FranchisesSchema = ReferenceSchema

export type Franchises = typeof FranchisesSchema.infer

export const GallerySchema = GroupBodySchema

export type Gallery = typeof GallerySchema.infer

export const GenreGroupingsSchema = GenreGroupingsTypeSchema

export type GenreGroupings = typeof GenreGroupingsSchema.infer

export const GenreGroupsSchema = GenreGroupsTypeSchema

export type GenreGroups = typeof GenreGroupsSchema.infer

export const HighlightSchema = ItemSchema

export type Highlight = typeof HighlightSchema.infer

export const SizeSchema = type({ 'units?': 'string', '+': 'reject' })

export type Size = typeof SizeSchema.infer

export const SourceAssetSchema = type({
  'dimensions?': DimensionsSchema,
  'focus_point?': FocusPointSchema,
  'mime_type?': 'string',
  'size?': SizeSchema,
  'uri?': 'string',
  '+': 'reject',
})

export type SourceAsset = typeof SourceAssetSchema.infer

export const ImageSchema = type({
  'author?': 'string',
  embargoed: EmbargoedSchema,
  'identifiers?': IdentifiersSchema,
  partner: PidSchema,
  pid: PidSchema,
  'shoot_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'source_asset?': SourceAssetSchema,
  'synopses?': SynopsesSchema,
  'template_url?': 'string',
  'title?': TitleSchema,
  'type?': 'string',
  '+': 'reject',
})

export type Image = typeof ImageSchema.infer

export const IsConcreteSchema = type('boolean')

export type IsConcrete = typeof IsConcreteSchema.infer

export const IsDownloadableSchema = type('boolean')

export type IsDownloadable = typeof IsDownloadableSchema.infer

export const IsSignedSchema = type('boolean')

export type IsSigned = typeof IsSignedSchema.infer

export const IsStreamableSchema = type('boolean')

export type IsStreamable = typeof IsStreamableSchema.infer

export const ItemOfSchema = ReferenceSchema

export type ItemOf = typeof ItemOfSchema.infer

export const ItemsForSchema = ReferenceSchema

export type ItemsFor = typeof ItemsForSchema.infer

export const NameSchema = type('string')

export type Name = typeof NameSchema.infer

export const MasterBrandSchema = type({
  'colour?': 'string',
  'competition_warning?': type({ href: 'string', pid: PidSchema, '+': 'reject' }),
  'ident?': 'string',
  'identifiers?': IdentifiersSchema,
  'image_link?': ImageLinkSchema,
  'images_mixin?': ImagesMixinSchema,
  'master_brand_date_range?': type({
    'end?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'start?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    '+': 'reject',
  }),
  mid: MidSchema,
  'name?': NameSchema,
  partner: PidSchema,
  'position?': PositionSchema,
  'synopses?': type({
    'long?': LongSchema,
    'medium?': MediumSchema,
    'short?': ShortSchema,
    '+': 'reject',
  }),
  'title?': TitleSchema,
  'url_key?': 'string',
  '+': 'reject',
})

export type MasterBrand = typeof MasterBrandSchema.infer

export const MediaAvailabilityTimeSchema = DateRangeSchema

export type MediaAvailabilityTime = typeof MediaAvailabilityTimeSchema.infer

export const MusicSchema = ItemSchema

export type Music = typeof MusicSchema.infer

export const NextSchema = type({ href: 'string', '+': 'reject' })

export type Next = typeof NextSchema.infer

export const PreviousSchema = type({ href: 'string', '+': 'reject' })

export type Previous = typeof PreviousSchema.infer

export const PaginationSchema = type({
  'next?': NextSchema,
  'previous?': PreviousSchema,
  '+': 'reject',
})

export type Pagination = typeof PaginationSchema.infer

export const PrioritySchema = type('number.integer')

export type Priority = typeof PrioritySchema.infer

export const PromotedBySchema = type('string')

export type PromotedBy = typeof PromotedBySchema.infer

export const PromotedForSchema = type('string')

export type PromotedFor = typeof PromotedForSchema.infer

export const StartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type StartTime = typeof StartTimeSchema.infer

export const UrlSchema = type('string')

export type Url = typeof UrlSchema.infer

export const PromotionSchema = type({
  'context?': ContextSchema,
  'end_time?': EndTimeSchema,
  'identifiers?': IdentifiersSchema,
  partner: PidSchema,
  pid: PidSchema,
  'priority?': PrioritySchema,
  'promoted_by?': PromotedBySchema,
  'promoted_for?': PromotedForSchema,
  'promotion_of?': PidReferenceSchema,
  'related_links?': RelatedLinksSchema,
  'start_time?': StartTimeSchema,
  'status?': StatusSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  updated_time: UpdatedTimeSchema,
  'uri?': UriSchema,
  'url?': UrlSchema,
  '+': 'reject',
})

export type Promotion = typeof PromotionSchema.infer

export const SeriesSchema = type({
  'alternate_images_mixin?': AlternateImagesMixinSchema,
  'ancestor_titles?': AncestorTitlesSchema,
  'ancestors?': ReferenceSchema,
  'ancestors_titles?': AncestorsTitlesSchema,
  'availability_mixin?': AvailabilityMixinSchema,
  'contributions_mixin?': ContributionsMixinSchema,
  embargoed: EmbargoedSchema,
  'expected_child_count?': ExpectedChildCountSchema,
  'genre_groupings?': GenreGroupingsTypeSchema,
  'identifiers?': IdentifiersSchema,
  'image_link?': ImageLinkSchema,
  'images_mixin?': ImagesMixinSchema,
  'is_embeddable?': IsEmbeddableSchema,
  'items_for?': ReferenceSchema,
  'master_brand_link?': MasterBrandLinkSchema,
  partner: PidSchema,
  pid: PidSchema,
  'previous_next_mixin?': PreviousNextMixinSchema,
  'programme_formats?': ProgrammeFormatsSchema,
  'programme_type?': ProgrammeTypeSchema,
  'related_links?': RelatedLinksSchema,
  'release_date_group?': ReleaseDateGroupSchema,
  'series_of?': PidReferenceSchema,
  'synopses?': SynopsesSchema,
  'title?': TitleSchema,
  updated_time: UpdatedTimeSchema,
  'uri?': UriSchema,
  '+': 'reject',
})

export type Series = typeof SeriesSchema.infer

export const RegionSchema = type('string')

export type Region = typeof RegionSchema.infer

export const ServiceSchema = type({
  'date_range?': DateRangeSchema,
  'description?': DescriptionSchema,
  'identifiers?': IdentifiersSchema,
  'ids?': IdsSchema,
  'is_concrete?': IsConcreteSchema,
  'is_downloadable?': IsDownloadableSchema,
  'is_streamable?': IsStreamableSchema,
  'master_brand_link?': MasterBrandLinkSchema,
  'media_type?': MediaTypeSchema,
  'name?': NameSchema,
  partner: PidSchema,
  'region?': RegionSchema,
  sid: SidSchema,
  'type?': TypeSchema,
  'updated_time?': UpdatedTimeSchema,
  '+': 'reject',
})

export type Service = typeof ServiceSchema.infer

export const TypesWithIdSchema = type({
  types: type({
    type: type(
      type(
        type({
          'id?': 'string',
          types: type({
            type: type(type(type({ 'id?': 'string', '+': 'reject' })).array()).and(
              type('unknown[] >= 1'),
            ),
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      ).array(),
    ).and(type('unknown[] >= 1')),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type TypesWithId = typeof TypesWithIdSchema.infer

export const VersionTypesWithIdSchema = type({
  version_types: type({
    version_type: type(
      type(
        type({
          'id?': 'string',
          version_types: type({
            version_type: type(type(type({ 'id?': 'string', '+': 'reject' })).array()).and(
              type('unknown[] >= 1'),
            ),
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      ).array(),
    ).and(type('unknown[] >= 1')),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type VersionTypesWithId = typeof VersionTypesWithIdSchema.infer

export const WarningSchema = type({
  '#text?': 'string',
  'short_description?': 'string',
  'warning_code?': 'string',
  '+': 'reject',
})

export type Warning = typeof WarningSchema.infer

export const WarningTextSchema = type({ '#text?': 'string', 'length?': 'string', '+': 'reject' })

export type WarningText = typeof WarningTextSchema.infer

export const WarningsSchema = type({
  'warning?': type(WarningSchema).array(),
  'warning_text?': type(WarningTextSchema).array(),
  '+': 'reject',
})

export type Warnings = typeof WarningsSchema.infer

export const VersionGroupSchema = type({
  version: type({
    'aspect_ratio?': 'string',
    'competition_warning?': CompetitionWarningSchema,
    'duration?': type('string').and(
      /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
    ),
    'identifiers?': IdentifiersSchema,
    'ids?': IdsSchema,
    pid: PidSchema,
    'types_with_id?': TypesWithIdSchema,
    updated_time: UpdatedTimeSchema,
    version: type({
      'aspect_ratio?': 'string',
      'competition_warning?': CompetitionWarningSchema,
      'duration?': type('string').and(
        /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
      ),
      'identifiers?': IdentifiersSchema,
      'ids?': IdsSchema,
      pid: PidSchema,
      'types_with_id?': TypesWithIdSchema,
      updated_time: UpdatedTimeSchema,
      'version_of?': PidReferenceSchema,
      'version_types_with_id?': VersionTypesWithIdSchema,
      'warnings?': WarningsSchema,
      '+': 'reject',
    }),
    'version_of?': PidReferenceSchema,
    'version_types_with_id?': VersionTypesWithIdSchema,
    'warnings?': WarningsSchema,
    '+': 'reject',
  }),
  '+': 'reject',
})

export type VersionGroup = typeof VersionGroupSchema.infer

export const PublicationRightsSchema = type({
  '#text?': 'string',
  'context?': 'string',
  'platform?': 'string',
  'territory?': 'string',
  'transport?': 'string',
  '+': 'reject',
})

export type PublicationRights = typeof PublicationRightsSchema.infer

export const ScheduledPublicationRightsSchema = type({
  'publication_rights?': type(PublicationRightsSchema).array(),
  '+': 'reject',
})

export type ScheduledPublicationRights = typeof ScheduledPublicationRightsSchema.infer

export const WindowSchema = type({
  'accurate_programme_time?': DateRangeSchema,
  'ancestor_titles?': AncestorTitlesSchema,
  'ancestors_titles?': AncestorsTitlesSchema,
  'identifiers?': IdentifiersSchema,
  'ids?': IdsSchema,
  'image_link?': ImageLinkSchema,
  'images_mixin?': ImagesMixinSchema,
  'media_availability_time?': DateRangeSchema,
  partner: PidSchema,
  pid: PidSchema,
  'scheduled_publication_rights?': ScheduledPublicationRightsSchema,
  'scheduled_time?': ScheduledTimeSchema,
  'service?': ServiceReferenceSchema,
  'updated_time?': UpdatedTimeSchema,
  'window_of?': type(PidReferenceSchema).array(),
  '+': 'reject',
})

export type Window = typeof WindowSchema.infer

export const ResultsSchema = type({
  'availability?': AvailabilitySchema,
  'brand?': BrandSchema,
  'broadcast?': BroadcastSchema,
  'chapter?': ItemSchema,
  'clip?': ClipSchema,
  'collection?': GroupBodySchema,
  'contributor?': ContributorSchema,
  'episode?': EpisodeSchema,
  'franchise?': GroupBodySchema,
  'gallery?': GroupBodySchema,
  'highlight?': ItemSchema,
  'image?': ImageSchema,
  'master_brand?': MasterBrandSchema,
  'more_than?': 'number.integer',
  'music?': ItemSchema,
  'other?': ItemSchema,
  page: 'number.integer',
  page_size: 'number.integer',
  'promotion?': PromotionSchema,
  'season?': GroupBodySchema,
  'series?': SeriesSchema,
  'service?': ServiceSchema,
  'speech?': ItemSchema,
  'total?': 'number.integer',
  'version_group?': VersionGroupSchema,
  'window?': WindowSchema,
  '+': 'reject',
})

export type Results = typeof ResultsSchema.infer

export const NitroSchema = type({
  'deprecations?': DeprecationsSchema,
  'filters?': FiltersSchema,
  'mixins?': MixinsSchema,
  'pagination?': PaginationSchema,
  'results?': ResultsSchema,
  'sorts?': SortsSchema,
  '+': 'delete',
})

export type Nitro = typeof NitroSchema.infer

export const OtherSchema = ItemSchema

export type Other = typeof OtherSchema.infer

export const PartnerSchema = PidSchema

export type Partner = typeof PartnerSchema.infer

export const PromotionOfSchema = PidReferenceSchema

export type PromotionOf = typeof PromotionOfSchema.infer

export const PublishedTimeSchema = BroadcastTimeSchema

export type PublishedTime = typeof PublishedTimeSchema.infer

export const ScheduleDateSchema = type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)

export type ScheduleDate = typeof ScheduleDateSchema.infer

export const SeasonSchema = GroupBodySchema

export type Season = typeof SeasonSchema.infer

export const SeriesOfSchema = PidReferenceSchema

export type SeriesOf = typeof SeriesOfSchema.infer

export const SpeechSchema = ItemSchema

export type Speech = typeof SpeechSchema.infer

export const VersionOfSchema = PidReferenceSchema

export type VersionOf = typeof VersionOfSchema.infer

export const WindowOfSchema = PidReferenceSchema

export type WindowOf = typeof WindowOfSchema.infer

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const getHandler = defineHandler({})

export const getAvailabilitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': "'scheduled_start'",
      'sort_direction?': "'ascending' | 'descending'",
      'availability?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'available'[]"),
      'descendants_of?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'media_set?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'territory?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'uk' | 'nonuk' | 'world'").array(),
      ),
      'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getBroadcastsHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': "'start_date'",
      'sort_direction?': "'ascending' | 'descending'",
      'mixin?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'titles'[]"),
      'authority?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'descendants_of?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'end_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'format?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'genre?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'item?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'people?': 'string',
      'pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'q?': 'string',
      'schedule_day?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'schedule_day_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'schedule_day_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'service_master_brand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sid?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'start_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'start_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'version?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': "'pid'",
      'sort_direction?': "'descending'",
      'mixin?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'alternate_images' | 'group_for' | 'images' | 'related_links'").array(),
      ),
      'for_descendants_of?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'for_programme?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'group?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'group_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'collection' | 'franchise' | 'gallery' | 'season'").array(),
      ),
      'member?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'partner_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'partner_pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'q?': 'string',
      'embargoed?': "'include' | 'exclude' | 'only'",
    })['~standard'],
  },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getImagesHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': "'group_position' | 'pid'",
      'sort_direction?': "'ascending' | 'descending'",
      'group?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'image_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'standard' | 'podcast' | 'store' | 'portrait' | 'letterbox'").array(),
      ),
      'is_alternate_image_for?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'is_image_for?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'partner_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'partner_pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'q?': 'string',
      'embargoed?': "'include' | 'exclude' | 'only'",
    })['~standard'],
  },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': "'pid'",
      'sort_direction?': "'descending'",
      'mixin?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'contributions' | 'images' | 'offset' | 'play_event'").array(),
      ),
      'authority?': 'string',
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'id_type?': 'string',
      'item_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'chapter' | 'highlight' | 'music' | 'speech' | 'other'").array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'partner_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'partner_pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'people?': 'string',
      'pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'programme?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'q?': 'string',
      'segment_event?': 'string',
    })['~standard'],
  },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getMasterBrandsHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': "'mid'",
      'sort_direction?': "'ascending'",
      'mixin?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'images'[]"),
      'mid?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'partner_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'partner_pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getPeopleHandler = defineHandler({
  query: {
    '~standard': type({
      'authority?': 'string',
      'has_external_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'true' | 'false'").array(),
      ),
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'id_type?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'partner_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'partner_pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'programme?': 'string',
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getPipsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getProgrammeDetailsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'partner_pid?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'pid?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
    })['~standard'],
  },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getProgrammesHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?':
        "'group_position' | 'pid' | 'position' | 'promotion' | 'release_date' | 'relevance' | 'scheduled_start' | 'strict_title' | 'title' | 'tree'",
      'sort_direction?': "'ascending' | 'descending'",
      'mixin?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'audio_described?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'true' | 'false'").array(),
      ),
      'availability?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'available' | 'pending'").array(),
      ),
      'availability_entity_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'episode' | 'clip'").array(),
      ),
      'availability_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'availability_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ondemand' | 'webcast' | 'simulcast'").array(),
      ),
      'children_of?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'descendants_of?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'duration?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'short' | 'medium' | 'long'").array(),
      ),
      'entity_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'brand' | 'series' | 'episode' | 'clip'").array(),
      ),
      'format?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'genre?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'group?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'initial_letter?': type('string').narrow(
        (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
      ),
      'initial_letter_end?': type('string').narrow(
        (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
      ),
      'initial_letter_start?': type('string').narrow(
        (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
      ),
      'initial_letter_strict?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
          ),
        ).array(),
      ),
      'item?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'master_brand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'media_set?': 'string',
      'media_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'audio' | 'audio_video'").array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'partner_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'partner_pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'payment_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'free' | 'bbcstore' | 'uscansvod'").array(),
      ),
      'people?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'promoted_for?': 'string',
      'q?': 'string',
      'signed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'exclusive' | 'inclusive' | 'exclude'").array(),
      ),
      'tag_name?': 'string',
      'tag_scheme?': 'string',
      'tleo?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'true' | 'false'").array(),
      ),
      'version?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'embargoed?': "'include' | 'exclude' | 'only'",
    })['~standard'],
  },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getPromotionsHandler = defineHandler({
  query: {
    '~standard': type({
      'mixin?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'related_links'[]"),
      'context?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'partner_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'partner_pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'promoted_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'promoted_for?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'q?': 'string',
      'status?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'current'[]"),
    })['~standard'],
  },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getSchedulesHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': "'start_date'",
      'sort_direction?': "'ascending' | 'descending'",
      'mixin?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ancestor_titles' | 'images' | 'titles'").array(),
      ),
      'authority?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'descendants_of?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'end_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'format?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'genre?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'group?': type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'id_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'item?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'partner_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'partner_pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'people?': 'string',
      'pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'q?': 'string',
      'repeat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'schedule_day?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'schedule_day_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'schedule_day_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'service_master_brand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sid?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'start_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'start_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'version?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getSchemaHandler = defineHandler({})

export const getServicesHandler = defineHandler({
  query: {
    '~standard': type({
      'end_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'mid?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'partner_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'partner_pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'q?': 'string',
      'service_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'Interactive' | 'Local Radio' | 'Master Brand Only' | 'National Radio' | 'On Demand' | 'Regional Radio' | 'Simulcast' | 'TV' | 'Web Only' | 'Webcast'",
        ).array(),
      ),
      'sid?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'start_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'start_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getV1BrandsPidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string' })['~standard'] },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getV1BrandsPidFranchisesIndexHandler = defineHandler({
  param: { '~standard': type({ pid: 'string' })['~standard'] },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getV1EpisodesPidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string' })['~standard'] },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getV1EpisodesPidAncestorsIndexHandler = defineHandler({
  param: { '~standard': type({ pid: 'string' })['~standard'] },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getV1EpisodesPidFormatsIndexHandler = defineHandler({
  param: { '~standard': type({ pid: 'string' })['~standard'] },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getV1EpisodesPidGenreGroupsIndexHandler = defineHandler({
  param: { '~standard': type({ pid: 'string' })['~standard'] },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getV1ImagesPidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string' })['~standard'] },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getV1MasterBrandsMbidHandler = defineHandler({
  param: { '~standard': type({ mbid: 'string' })['~standard'] },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getV1PromotionsPidHandler = defineHandler({
  param: { '~standard': type({ pid: 'string' })['~standard'] },
  response: { '~standard': NitroSchema['~standard'] },
})

export const getVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'availability?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'available'[]"),
      'descendants_of?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'media_set?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'partner_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'partner_pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'payment_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'free' | 'bbcstore' | 'uscansvod'").array(),
      ),
      'pid?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        ).array(),
      ),
      'embargoed?': "'include' | 'exclude' | 'only'",
    })['~standard'],
  },
  response: { '~standard': NitroSchema['~standard'] },
})
