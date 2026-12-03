import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StatusCountSchema = z.object({
  Count: z.int32().exactOptional(),
  StatusId: z.int32().exactOptional(),
})

export type StatusCount = z.infer<typeof StatusCountSchema>

export const PagingInfoSchema = z.object({
  GlobalStatusCounts: z.array(StatusCountSchema).exactOptional(),
  GlobalTotal: z.int32().exactOptional(),
  Skip: z.int32().exactOptional(),
  StatusCounts: z.array(StatusCountSchema).exactOptional(),
  Take: z.int32().exactOptional(),
  Total: z.int32().exactOptional(),
})

export type PagingInfo = z.infer<typeof PagingInfoSchema>

export const MemberForDateSchema = z.object({
  Constituency: z.string().exactOptional(),
  ListAs: z.string().exactOptional(),
  MnisId: z.int32().exactOptional(),
  Name: z.string().exactOptional(),
  Party: z.string().exactOptional(),
  PartyColour: z.string().exactOptional(),
  PartyId: z.int32().exactOptional(),
  PhotoUrl: z.string().meta({ readOnly: true }).exactOptional(),
  PimsId: z.int32().exactOptional(),
  Status: z.string().exactOptional(),
})

export type MemberForDate = z.infer<typeof MemberForDateSchema>

export const PublishedEarlyDayMotionSchema = z.object({
  AmendmentSuffix: z.string().exactOptional(),
  AmendmentToMotionId: z.int32().exactOptional(),
  DateTabled: z.iso.datetime({ offset: true }).exactOptional(),
  Id: z.int32().exactOptional(),
  MemberId: z.int32().exactOptional(),
  MotionText: z.string().exactOptional(),
  PrayingAgainstNegativeStatutoryInstrumentId: z.int32().exactOptional(),
  PrimarySponsor: MemberForDateSchema.exactOptional(),
  SponsorsCount: z.int32().exactOptional(),
  Status: z.enum(['Published', 'Withdrawn']).exactOptional(),
  StatusDate: z.iso.datetime({ offset: true }).exactOptional(),
  StatutoryInstrumentNumber: z.int32().exactOptional(),
  StatutoryInstrumentTitle: z.string().exactOptional(),
  StatutoryInstrumentYear: z.string().exactOptional(),
  Title: z.string().exactOptional(),
  UIN: z.int32().exactOptional(),
  UINWithAmendmentSuffix: z.string().exactOptional(),
})

export type PublishedEarlyDayMotion = z.infer<typeof PublishedEarlyDayMotionSchema>

export const ApiResponseListPublishedEarlyDayMotionSchema = z.object({
  Errors: z.array(z.string()).exactOptional(),
  PagingInfo: PagingInfoSchema.exactOptional(),
  Response: z.array(PublishedEarlyDayMotionSchema).exactOptional(),
  StatusCode: z
    .enum([
      'Continue',
      'SwitchingProtocols',
      'OK',
      'Created',
      'Accepted',
      'NonAuthoritativeInformation',
      'NoContent',
      'ResetContent',
      'PartialContent',
      'MultipleChoices',
      'Ambiguous',
      'MovedPermanently',
      'Moved',
      'Found',
      'Redirect',
      'SeeOther',
      'RedirectMethod',
      'NotModified',
      'UseProxy',
      'Unused',
      'TemporaryRedirect',
      'RedirectKeepVerb',
      'BadRequest',
      'Unauthorized',
      'PaymentRequired',
      'Forbidden',
      'NotFound',
      'MethodNotAllowed',
      'NotAcceptable',
      'ProxyAuthenticationRequired',
      'RequestTimeout',
      'Conflict',
      'Gone',
      'LengthRequired',
      'PreconditionFailed',
      'RequestEntityTooLarge',
      'RequestUriTooLong',
      'UnsupportedMediaType',
      'RequestedRangeNotSatisfiable',
      'ExpectationFailed',
      'UpgradeRequired',
      'InternalServerError',
      'NotImplemented',
      'BadGateway',
      'ServiceUnavailable',
      'GatewayTimeout',
      'HttpVersionNotSupported',
    ])
    .exactOptional(),
  Success: z.boolean().meta({ readOnly: true }).exactOptional(),
})

export type ApiResponseListPublishedEarlyDayMotion = z.infer<
  typeof ApiResponseListPublishedEarlyDayMotionSchema
>

export const PublishedOralQuestionTimeSchema = z.object({
  AnsweringBodyNames: z.string().meta({ readOnly: true }).exactOptional(),
  AnsweringMinisterTitles: z.string().meta({ readOnly: true }).exactOptional(),
  AnsweringWhen: z.iso.datetime({ offset: true }).exactOptional(),
  DeadlineWhen: z.iso.datetime({ offset: true }).exactOptional(),
  Id: z.int32().exactOptional(),
  SubstantiveTime: z.string().exactOptional(),
  TopicalTime: z.string().exactOptional(),
})

export type PublishedOralQuestionTime = z.infer<typeof PublishedOralQuestionTimeSchema>

export const ApiResponseListPublishedOralQuestionTimeSchema = z.object({
  Errors: z.array(z.string()).exactOptional(),
  PagingInfo: PagingInfoSchema.exactOptional(),
  Response: z.array(PublishedOralQuestionTimeSchema).exactOptional(),
  StatusCode: z
    .enum([
      'Continue',
      'SwitchingProtocols',
      'OK',
      'Created',
      'Accepted',
      'NonAuthoritativeInformation',
      'NoContent',
      'ResetContent',
      'PartialContent',
      'MultipleChoices',
      'Ambiguous',
      'MovedPermanently',
      'Moved',
      'Found',
      'Redirect',
      'SeeOther',
      'RedirectMethod',
      'NotModified',
      'UseProxy',
      'Unused',
      'TemporaryRedirect',
      'RedirectKeepVerb',
      'BadRequest',
      'Unauthorized',
      'PaymentRequired',
      'Forbidden',
      'NotFound',
      'MethodNotAllowed',
      'NotAcceptable',
      'ProxyAuthenticationRequired',
      'RequestTimeout',
      'Conflict',
      'Gone',
      'LengthRequired',
      'PreconditionFailed',
      'RequestEntityTooLarge',
      'RequestUriTooLong',
      'UnsupportedMediaType',
      'RequestedRangeNotSatisfiable',
      'ExpectationFailed',
      'UpgradeRequired',
      'InternalServerError',
      'NotImplemented',
      'BadGateway',
      'ServiceUnavailable',
      'GatewayTimeout',
      'HttpVersionNotSupported',
    ])
    .exactOptional(),
  Success: z.boolean().meta({ readOnly: true }).exactOptional(),
})

export type ApiResponseListPublishedOralQuestionTime = z.infer<
  typeof ApiResponseListPublishedOralQuestionTimeSchema
>

export const PublishedOralQuestionSchema = z.object({
  AnsweringBody: z.string().exactOptional(),
  AnsweringBodyId: z.int32().exactOptional(),
  AnsweringMinister: MemberForDateSchema.exactOptional(),
  AnsweringMinisterId: z.int32().exactOptional(),
  AnsweringMinisterTitle: z.string().exactOptional(),
  AnsweringWhen: z.iso.datetime({ offset: true }).exactOptional(),
  AskingMember: MemberForDateSchema.exactOptional(),
  AskingMemberId: z.int32().exactOptional(),
  DeclarableInterestDetail: z.string().exactOptional(),
  HansardLink: z.string().exactOptional(),
  Id: z.int32().exactOptional(),
  Number: z.int32().exactOptional(),
  QuestionText: z.string().exactOptional(),
  QuestionType: z.enum(['Substantive', 'Topical']).exactOptional(),
  RemovedFromToBeAskedWhen: z.iso.datetime({ offset: true }).exactOptional(),
  Status: z
    .enum([
      'Submitted',
      'Carded',
      'Unsaved',
      'ReadyForShuffle',
      'ToBeAsked',
      'ShuffleUnsuccessful',
      'Withdrawn',
      'Unstarred',
      'Draft',
      'ForReview',
      'Unasked',
      'Transferred',
    ])
    .exactOptional(),
  TabledWhen: z.iso.datetime({ offset: true }).exactOptional(),
  UIN: z.int32().exactOptional(),
})

export type PublishedOralQuestion = z.infer<typeof PublishedOralQuestionSchema>

export const ApiResponseListPublishedOralQuestionSchema = z.object({
  Errors: z.array(z.string()).exactOptional(),
  PagingInfo: PagingInfoSchema.exactOptional(),
  Response: z.array(PublishedOralQuestionSchema).exactOptional(),
  StatusCode: z
    .enum([
      'Continue',
      'SwitchingProtocols',
      'OK',
      'Created',
      'Accepted',
      'NonAuthoritativeInformation',
      'NoContent',
      'ResetContent',
      'PartialContent',
      'MultipleChoices',
      'Ambiguous',
      'MovedPermanently',
      'Moved',
      'Found',
      'Redirect',
      'SeeOther',
      'RedirectMethod',
      'NotModified',
      'UseProxy',
      'Unused',
      'TemporaryRedirect',
      'RedirectKeepVerb',
      'BadRequest',
      'Unauthorized',
      'PaymentRequired',
      'Forbidden',
      'NotFound',
      'MethodNotAllowed',
      'NotAcceptable',
      'ProxyAuthenticationRequired',
      'RequestTimeout',
      'Conflict',
      'Gone',
      'LengthRequired',
      'PreconditionFailed',
      'RequestEntityTooLarge',
      'RequestUriTooLong',
      'UnsupportedMediaType',
      'RequestedRangeNotSatisfiable',
      'ExpectationFailed',
      'UpgradeRequired',
      'InternalServerError',
      'NotImplemented',
      'BadGateway',
      'ServiceUnavailable',
      'GatewayTimeout',
      'HttpVersionNotSupported',
    ])
    .exactOptional(),
  Success: z.boolean().meta({ readOnly: true }).exactOptional(),
})

export type ApiResponseListPublishedOralQuestion = z.infer<
  typeof ApiResponseListPublishedOralQuestionSchema
>

export const PublishedWrittenQuestionSchema = z.object({
  Answer: z.string().exactOptional(),
  AnsweredWhen: z.iso.datetime({ offset: true }).exactOptional(),
  AnsweringBody: z.string().exactOptional(),
  AnsweringBodyId: z.int32().exactOptional(),
  AnsweringMinister: MemberForDateSchema.exactOptional(),
  AnsweringMinisterId: z.int32().exactOptional(),
  AnsweringMinisterTitle: z.string().exactOptional(),
  AskingMember: MemberForDateSchema.exactOptional(),
  AskingMemberId: z.int32().exactOptional(),
  DueForAnswer: z.iso.datetime({ offset: true }).exactOptional(),
  Id: z.int32().exactOptional(),
  QuestionText: z.string().exactOptional(),
  QuestionType: z.enum(['NamedDay', 'Ordinary']).exactOptional(),
  TabledWhen: z.iso.datetime({ offset: true }).exactOptional(),
  UIN: z.int32().exactOptional(),
})

export type PublishedWrittenQuestion = z.infer<typeof PublishedWrittenQuestionSchema>

export const ApiResponseListPublishedWrittenQuestionSchema = z.object({
  Errors: z.array(z.string()).exactOptional(),
  PagingInfo: PagingInfoSchema.exactOptional(),
  Response: z.array(PublishedWrittenQuestionSchema).exactOptional(),
  StatusCode: z
    .enum([
      'Continue',
      'SwitchingProtocols',
      'OK',
      'Created',
      'Accepted',
      'NonAuthoritativeInformation',
      'NoContent',
      'ResetContent',
      'PartialContent',
      'MultipleChoices',
      'Ambiguous',
      'MovedPermanently',
      'Moved',
      'Found',
      'Redirect',
      'SeeOther',
      'RedirectMethod',
      'NotModified',
      'UseProxy',
      'Unused',
      'TemporaryRedirect',
      'RedirectKeepVerb',
      'BadRequest',
      'Unauthorized',
      'PaymentRequired',
      'Forbidden',
      'NotFound',
      'MethodNotAllowed',
      'NotAcceptable',
      'ProxyAuthenticationRequired',
      'RequestTimeout',
      'Conflict',
      'Gone',
      'LengthRequired',
      'PreconditionFailed',
      'RequestEntityTooLarge',
      'RequestUriTooLong',
      'UnsupportedMediaType',
      'RequestedRangeNotSatisfiable',
      'ExpectationFailed',
      'UpgradeRequired',
      'InternalServerError',
      'NotImplemented',
      'BadGateway',
      'ServiceUnavailable',
      'GatewayTimeout',
      'HttpVersionNotSupported',
    ])
    .exactOptional(),
  Success: z.boolean().meta({ readOnly: true }).exactOptional(),
})

export type ApiResponseListPublishedWrittenQuestion = z.infer<
  typeof ApiResponseListPublishedWrittenQuestionSchema
>

export const ApiResponseObjectSchema = z.object({
  Errors: z.array(z.string()).exactOptional(),
  PagingInfo: PagingInfoSchema.exactOptional(),
  Response: z.object({}).exactOptional(),
  StatusCode: z
    .enum([
      'Continue',
      'SwitchingProtocols',
      'OK',
      'Created',
      'Accepted',
      'NonAuthoritativeInformation',
      'NoContent',
      'ResetContent',
      'PartialContent',
      'MultipleChoices',
      'Ambiguous',
      'MovedPermanently',
      'Moved',
      'Found',
      'Redirect',
      'SeeOther',
      'RedirectMethod',
      'NotModified',
      'UseProxy',
      'Unused',
      'TemporaryRedirect',
      'RedirectKeepVerb',
      'BadRequest',
      'Unauthorized',
      'PaymentRequired',
      'Forbidden',
      'NotFound',
      'MethodNotAllowed',
      'NotAcceptable',
      'ProxyAuthenticationRequired',
      'RequestTimeout',
      'Conflict',
      'Gone',
      'LengthRequired',
      'PreconditionFailed',
      'RequestEntityTooLarge',
      'RequestUriTooLong',
      'UnsupportedMediaType',
      'RequestedRangeNotSatisfiable',
      'ExpectationFailed',
      'UpgradeRequired',
      'InternalServerError',
      'NotImplemented',
      'BadGateway',
      'ServiceUnavailable',
      'GatewayTimeout',
      'HttpVersionNotSupported',
    ])
    .exactOptional(),
  Success: z.boolean().meta({ readOnly: true }).exactOptional(),
})

export type ApiResponseObject = z.infer<typeof ApiResponseObjectSchema>

export const PublishedEarlyDayMotionSponsorSchema = z.object({
  CreatedWhen: z.iso.datetime({ offset: true }).exactOptional(),
  Id: z.int32().exactOptional(),
  IsWithdrawn: z.boolean().exactOptional(),
  Member: MemberForDateSchema.exactOptional(),
  MemberId: z.int32().exactOptional(),
  SponsoringOrder: z.int32().exactOptional(),
  WithdrawnDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type PublishedEarlyDayMotionSponsor = z.infer<typeof PublishedEarlyDayMotionSponsorSchema>

type PublishedEarlyDayMotionDetailsType = {
  AmendmentSuffix?: string
  AmendmentToMotionId?: number
  Amendments?: PublishedEarlyDayMotionDetailsType[]
  DateTabled?: string
  Id?: number
  MemberId?: number
  MotionText?: string
  PrayingAgainstNegativeStatutoryInstrumentId?: number
  PrimarySponsor?: z.infer<typeof MemberForDateSchema>
  Sponsors?: z.infer<typeof PublishedEarlyDayMotionSponsorSchema>[]
  SponsorsCount?: number
  Status?: 'Published' | 'Withdrawn'
  StatusDate?: string
  StatutoryInstrumentNumber?: number
  StatutoryInstrumentTitle?: string
  StatutoryInstrumentYear?: string
  Title?: string
  UIN?: number
  UINWithAmendmentSuffix?: string
}

export const PublishedEarlyDayMotionDetailsSchema: z.ZodType<PublishedEarlyDayMotionDetailsType> =
  z.object({
    AmendmentSuffix: z.string().exactOptional(),
    AmendmentToMotionId: z.int32().exactOptional(),
    Amendments: z.array(z.lazy(() => PublishedEarlyDayMotionDetailsSchema)).exactOptional(),
    DateTabled: z.iso.datetime({ offset: true }).exactOptional(),
    Id: z.int32().exactOptional(),
    MemberId: z.int32().exactOptional(),
    MotionText: z.string().exactOptional(),
    PrayingAgainstNegativeStatutoryInstrumentId: z.int32().exactOptional(),
    PrimarySponsor: MemberForDateSchema.exactOptional(),
    Sponsors: z.array(PublishedEarlyDayMotionSponsorSchema).exactOptional(),
    SponsorsCount: z.int32().exactOptional(),
    Status: z.enum(['Published', 'Withdrawn']).exactOptional(),
    StatusDate: z.iso.datetime({ offset: true }).exactOptional(),
    StatutoryInstrumentNumber: z.int32().exactOptional(),
    StatutoryInstrumentTitle: z.string().exactOptional(),
    StatutoryInstrumentYear: z.string().exactOptional(),
    Title: z.string().exactOptional(),
    UIN: z.int32().exactOptional(),
    UINWithAmendmentSuffix: z.string().exactOptional(),
  })

export type PublishedEarlyDayMotionDetails = z.infer<typeof PublishedEarlyDayMotionDetailsSchema>

export const ApiResponsePublishedEarlyDayMotionDetailsSchema = z.object({
  Errors: z.array(z.string()).exactOptional(),
  PagingInfo: PagingInfoSchema.exactOptional(),
  Response: PublishedEarlyDayMotionDetailsSchema.exactOptional(),
  StatusCode: z
    .enum([
      'Continue',
      'SwitchingProtocols',
      'OK',
      'Created',
      'Accepted',
      'NonAuthoritativeInformation',
      'NoContent',
      'ResetContent',
      'PartialContent',
      'MultipleChoices',
      'Ambiguous',
      'MovedPermanently',
      'Moved',
      'Found',
      'Redirect',
      'SeeOther',
      'RedirectMethod',
      'NotModified',
      'UseProxy',
      'Unused',
      'TemporaryRedirect',
      'RedirectKeepVerb',
      'BadRequest',
      'Unauthorized',
      'PaymentRequired',
      'Forbidden',
      'NotFound',
      'MethodNotAllowed',
      'NotAcceptable',
      'ProxyAuthenticationRequired',
      'RequestTimeout',
      'Conflict',
      'Gone',
      'LengthRequired',
      'PreconditionFailed',
      'RequestEntityTooLarge',
      'RequestUriTooLong',
      'UnsupportedMediaType',
      'RequestedRangeNotSatisfiable',
      'ExpectationFailed',
      'UpgradeRequired',
      'InternalServerError',
      'NotImplemented',
      'BadGateway',
      'ServiceUnavailable',
      'GatewayTimeout',
      'HttpVersionNotSupported',
    ])
    .exactOptional(),
  Success: z.boolean().meta({ readOnly: true }).exactOptional(),
})

export type ApiResponsePublishedEarlyDayMotionDetails = z.infer<
  typeof ApiResponsePublishedEarlyDayMotionDetailsSchema
>

export const PublishedEarlyDayMotionQueryParametersSchema = z.object({
  CurrentStatusDateEnd: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Early Day Motions where the current status has been set on or before the date provided. Date format YYYY-MM-DD.',
    })
    .exactOptional(),
  CurrentStatusDateStart: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Early Day Motions where the current status has been set on or after the date provided. Date format YYYY-MM-DD.',
    })
    .exactOptional(),
  EdmIds: z
    .array(z.int32())
    .meta({ description: 'Early Day Motions with an ID in the list provided.' })
    .exactOptional(),
  IncludeSponsoredByMember: z
    .boolean()
    .meta({ description: 'Include Early Day Motions sponsored by Member specified' })
    .exactOptional(),
  IsPrayer: z
    .boolean()
    .meta({
      description: 'Early Day Motions which are a prayer against a Negative Statutory Instrument.',
    })
    .exactOptional(),
  MemberId: z
    .int32()
    .meta({ description: 'Return Early Day Motions tabled by Member with ID provided.' })
    .exactOptional(),
  OrderBy: z
    .enum([
      'DateTabledAsc',
      'DateTabledDesc',
      'TitleAsc',
      'TitleDesc',
      'SignatureCountAsc',
      'SignatureCountDesc',
    ])
    .meta({
      description:
        'Order results by date tabled, title or signature count. Default is date tabled.',
    })
    .exactOptional(),
  SearchTerm: z
    .string()
    .meta({ description: 'Early Day Motions where the title includes the search term provided.' })
    .exactOptional(),
  Skip: z
    .int32()
    .meta({ description: 'The number of records to skip from the first, default is 0.' })
    .exactOptional(),
  Statuses: z
    .array(z.enum(['Published', 'Withdrawn']))
    .meta({ description: 'Early Day Motions where current status is in the selected list.' })
    .exactOptional(),
  TabledEndDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Early Day Motions where the date tabled is on or before the date provided. Date format YYYY-MM-DD.',
    })
    .exactOptional(),
  TabledStartDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Early Day Motions where the date tabled is on or after the date provided. Date format YYYY-MM-DD.',
    })
    .exactOptional(),
  Take: z
    .int32()
    .meta({ description: 'The number of records to return, default is 25, maximum is 100.' })
    .exactOptional(),
  UINWithAmendmentSuffix: z
    .string()
    .meta({ description: 'Early Day Motions with an UINWithAmendmentSuffix provided.' })
    .exactOptional(),
})

export type PublishedEarlyDayMotionQueryParameters = z.infer<
  typeof PublishedEarlyDayMotionQueryParametersSchema
>

export const PublishedOralQuestionQueryParametersSchema = z.object({
  AnsweringBodyIds: z
    .array(z.int32())
    .meta({
      description:
        'Which answering body is to respond. A list of answering bodies can be found <a target="_blank" href="http://data.parliament.uk/membersdataplatform/services/mnis/referencedata/AnsweringBodies/">here</a>.',
    })
    .exactOptional(),
  AnsweringDateEnd: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Oral Questions where the answering date has been set on or before the date provided. Date format YYYY-MM-DD.',
    })
    .exactOptional(),
  AnsweringDateStart: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Oral Questions where the answering date has been set on or after the date provided. Date format YYYY-MM-DD.',
    })
    .exactOptional(),
  AskingMemberIds: z
    .array(z.int32())
    .meta({
      description:
        'The ID of the member asking the question. Lists of member IDs for each house are available <a href="http://data.parliament.uk/membersdataplatform/services/mnis/members/query/house=Commons" target="_blank">Commons</a> and <a href="http://data.parliament.uk/membersdataplatform/services/mnis/members/query/house=Lords" target="_blank">Lords</a>.',
    })
    .exactOptional(),
  OralQuestionTimeId: z
    .int32()
    .meta({
      description:
        'Oral Questions where the question is within the question time with the ID provided',
    })
    .exactOptional(),
  QuestionType: z
    .enum(['Substantive', 'Topical'])
    .meta({
      description:
        'Oral Questions where the question type is the selected type, substantive or topical.',
    })
    .exactOptional(),
  Skip: z
    .int32()
    .meta({ description: 'The number of records to skip from the first, default is 0.' })
    .exactOptional(),
  Take: z
    .int32()
    .meta({ description: 'The number of records to return, default is 25, maximum is 100.' })
    .exactOptional(),
  UINs: z
    .array(z.int32())
    .meta({
      description:
        'The UIN for the question - note that UINs reset at the start of each Parliamentary session.',
    })
    .exactOptional(),
})

export type PublishedOralQuestionQueryParameters = z.infer<
  typeof PublishedOralQuestionQueryParametersSchema
>

export const PublishedOralQuestionTimeQueryParametersSchema = z.object({
  AnsweringBodyIds: z
    .array(z.int32())
    .meta({
      description:
        'Which answering body is to respond. A list of answering bodies can be found <a target="_blank" href="http://data.parliament.uk/membersdataplatform/services/mnis/referencedata/AnsweringBodies/">here</a>.',
    })
    .exactOptional(),
  AnsweringDateEnd: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Oral Questions Time where the answering date has been set on or before the date provided. Date format YYYY-MM-DD.',
    })
    .exactOptional(),
  AnsweringDateStart: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Oral Questions Time where the answering date has been set on or after the date provided. Date format YYYY-MM-DD.',
    })
    .exactOptional(),
  DeadlineDateEnd: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Oral Questions Time where the deadline date has been set on or before the date provided. Date format YYYY-MM-DD.',
    })
    .exactOptional(),
  DeadlineDateStart: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Oral Questions Time where the deadline date has been set on or after the date provided. Date format YYYY-MM-DD.',
    })
    .exactOptional(),
  OralQuestionTimeId: z.int32().meta({ description: 'Identifier of the OQT' }).exactOptional(),
  Skip: z
    .int32()
    .meta({ description: 'The number of records to skip from the first, default is 0.' })
    .exactOptional(),
  Take: z
    .int32()
    .meta({ description: 'The number of records to return, default is 25, maximum is 100.' })
    .exactOptional(),
})

export type PublishedOralQuestionTimeQueryParameters = z.infer<
  typeof PublishedOralQuestionTimeQueryParametersSchema
>

export const getEarlyDayMotionIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ApiResponseListPublishedWrittenQuestionSchema,
})

export const getEarlyDayMotionsListHandler = defineHandler({
  query: z.object({
    'parameters.edmIds': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    'parameters.uINWithAmendmentSuffix': z.string().exactOptional(),
    'parameters.searchTerm': z.string().exactOptional(),
    'parameters.currentStatusDateStart': z.iso.datetime({ offset: true }).exactOptional(),
    'parameters.currentStatusDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
    'parameters.isPrayer': z.stringbool().exactOptional(),
    'parameters.memberId': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'parameters.includeSponsoredByMember': z.stringbool().exactOptional(),
    'parameters.tabledStartDate': z.iso.datetime({ offset: true }).exactOptional(),
    'parameters.tabledEndDate': z.iso.datetime({ offset: true }).exactOptional(),
    'parameters.statuses': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['Published', 'Withdrawn'])),
      )
      .exactOptional(),
    'parameters.orderBy': z
      .enum([
        'DateTabledAsc',
        'DateTabledDesc',
        'TitleAsc',
        'TitleDesc',
        'SignatureCountAsc',
        'SignatureCountDesc',
      ])
      .exactOptional(),
    'parameters.skip': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'parameters.take': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ApiResponseListPublishedWrittenQuestionSchema,
})

export const getOralquestionsListHandler = defineHandler({
  query: z.object({
    'parameters.answeringDateStart': z.iso.datetime({ offset: true }).exactOptional(),
    'parameters.answeringDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
    'parameters.questionType': z.enum(['Substantive', 'Topical']).exactOptional(),
    'parameters.oralQuestionTimeId': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'parameters.askingMemberIds': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    'parameters.uINs': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    'parameters.answeringBodyIds': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    'parameters.skip': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'parameters.take': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ApiResponseListPublishedWrittenQuestionSchema,
})

export const getOralquestiontimesListHandler = defineHandler({
  query: z.object({
    'parameters.answeringDateStart': z.iso.datetime({ offset: true }).exactOptional(),
    'parameters.answeringDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
    'parameters.deadlineDateStart': z.iso.datetime({ offset: true }).exactOptional(),
    'parameters.deadlineDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
    'parameters.oralQuestionTimeId': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'parameters.answeringBodyIds': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    'parameters.skip': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'parameters.take': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ApiResponseListPublishedWrittenQuestionSchema,
})
