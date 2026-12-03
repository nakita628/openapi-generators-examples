import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StatusCountSchema = v.partial(
  v.object({
    Count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    StatusId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type StatusCount = v.InferOutput<typeof StatusCountSchema>

export const PagingInfoSchema = v.partial(
  v.object({
    GlobalStatusCounts: v.array(StatusCountSchema),
    GlobalTotal: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    StatusCounts: v.array(StatusCountSchema),
    Take: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PagingInfo = v.InferOutput<typeof PagingInfoSchema>

export const MemberForDateSchema = v.partial(
  v.object({
    Constituency: v.string(),
    ListAs: v.string(),
    MnisId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Name: v.string(),
    Party: v.string(),
    PartyColour: v.string(),
    PartyId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PhotoUrl: v.pipe(v.string(), v.metadata({ readOnly: true })),
    PimsId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Status: v.string(),
  }),
)

export type MemberForDate = v.InferOutput<typeof MemberForDateSchema>

export const PublishedEarlyDayMotionSchema = v.partial(
  v.object({
    AmendmentSuffix: v.string(),
    AmendmentToMotionId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    DateTabled: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    MemberId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    MotionText: v.string(),
    PrayingAgainstNegativeStatutoryInstrumentId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    PrimarySponsor: MemberForDateSchema,
    SponsorsCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Status: v.picklist(['Published', 'Withdrawn']),
    StatusDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    StatutoryInstrumentNumber: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    StatutoryInstrumentTitle: v.string(),
    StatutoryInstrumentYear: v.string(),
    Title: v.string(),
    UIN: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    UINWithAmendmentSuffix: v.string(),
  }),
)

export type PublishedEarlyDayMotion = v.InferOutput<typeof PublishedEarlyDayMotionSchema>

export const ApiResponseListPublishedEarlyDayMotionSchema = v.partial(
  v.object({
    Errors: v.array(v.string()),
    PagingInfo: PagingInfoSchema,
    Response: v.array(PublishedEarlyDayMotionSchema),
    StatusCode: v.picklist([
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
    ]),
    Success: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type ApiResponseListPublishedEarlyDayMotion = v.InferOutput<
  typeof ApiResponseListPublishedEarlyDayMotionSchema
>

export const PublishedOralQuestionTimeSchema = v.partial(
  v.object({
    AnsweringBodyNames: v.pipe(v.string(), v.metadata({ readOnly: true })),
    AnsweringMinisterTitles: v.pipe(v.string(), v.metadata({ readOnly: true })),
    AnsweringWhen: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    DeadlineWhen: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    SubstantiveTime: v.string(),
    TopicalTime: v.string(),
  }),
)

export type PublishedOralQuestionTime = v.InferOutput<typeof PublishedOralQuestionTimeSchema>

export const ApiResponseListPublishedOralQuestionTimeSchema = v.partial(
  v.object({
    Errors: v.array(v.string()),
    PagingInfo: PagingInfoSchema,
    Response: v.array(PublishedOralQuestionTimeSchema),
    StatusCode: v.picklist([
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
    ]),
    Success: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type ApiResponseListPublishedOralQuestionTime = v.InferOutput<
  typeof ApiResponseListPublishedOralQuestionTimeSchema
>

export const PublishedOralQuestionSchema = v.partial(
  v.object({
    AnsweringBody: v.string(),
    AnsweringBodyId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    AnsweringMinister: MemberForDateSchema,
    AnsweringMinisterId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    AnsweringMinisterTitle: v.string(),
    AnsweringWhen: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    AskingMember: MemberForDateSchema,
    AskingMemberId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    DeclarableInterestDetail: v.string(),
    HansardLink: v.string(),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    QuestionText: v.string(),
    QuestionType: v.picklist(['Substantive', 'Topical']),
    RemovedFromToBeAskedWhen: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Status: v.picklist([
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
    ]),
    TabledWhen: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    UIN: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PublishedOralQuestion = v.InferOutput<typeof PublishedOralQuestionSchema>

export const ApiResponseListPublishedOralQuestionSchema = v.partial(
  v.object({
    Errors: v.array(v.string()),
    PagingInfo: PagingInfoSchema,
    Response: v.array(PublishedOralQuestionSchema),
    StatusCode: v.picklist([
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
    ]),
    Success: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type ApiResponseListPublishedOralQuestion = v.InferOutput<
  typeof ApiResponseListPublishedOralQuestionSchema
>

export const PublishedWrittenQuestionSchema = v.partial(
  v.object({
    Answer: v.string(),
    AnsweredWhen: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    AnsweringBody: v.string(),
    AnsweringBodyId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    AnsweringMinister: MemberForDateSchema,
    AnsweringMinisterId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    AnsweringMinisterTitle: v.string(),
    AskingMember: MemberForDateSchema,
    AskingMemberId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    DueForAnswer: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    QuestionText: v.string(),
    QuestionType: v.picklist(['NamedDay', 'Ordinary']),
    TabledWhen: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    UIN: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PublishedWrittenQuestion = v.InferOutput<typeof PublishedWrittenQuestionSchema>

export const ApiResponseListPublishedWrittenQuestionSchema = v.partial(
  v.object({
    Errors: v.array(v.string()),
    PagingInfo: PagingInfoSchema,
    Response: v.array(PublishedWrittenQuestionSchema),
    StatusCode: v.picklist([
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
    ]),
    Success: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type ApiResponseListPublishedWrittenQuestion = v.InferOutput<
  typeof ApiResponseListPublishedWrittenQuestionSchema
>

export const ApiResponseObjectSchema = v.partial(
  v.object({
    Errors: v.array(v.string()),
    PagingInfo: PagingInfoSchema,
    Response: v.object({}),
    StatusCode: v.picklist([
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
    ]),
    Success: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type ApiResponseObject = v.InferOutput<typeof ApiResponseObjectSchema>

export const PublishedEarlyDayMotionSponsorSchema = v.partial(
  v.object({
    CreatedWhen: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    IsWithdrawn: v.boolean(),
    Member: MemberForDateSchema,
    MemberId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    SponsoringOrder: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    WithdrawnDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type PublishedEarlyDayMotionSponsor = v.InferOutput<
  typeof PublishedEarlyDayMotionSponsorSchema
>

type PublishedEarlyDayMotionDetailsType = {
  AmendmentSuffix?: string | undefined
  AmendmentToMotionId?: number | undefined
  Amendments?: PublishedEarlyDayMotionDetailsType[] | undefined
  DateTabled?: string | undefined
  Id?: number | undefined
  MemberId?: number | undefined
  MotionText?: string | undefined
  PrayingAgainstNegativeStatutoryInstrumentId?: number | undefined
  PrimarySponsor?: v.InferOutput<typeof MemberForDateSchema> | undefined
  Sponsors?: v.InferOutput<typeof PublishedEarlyDayMotionSponsorSchema>[] | undefined
  SponsorsCount?: number | undefined
  Status?: 'Published' | 'Withdrawn' | undefined
  StatusDate?: string | undefined
  StatutoryInstrumentNumber?: number | undefined
  StatutoryInstrumentTitle?: string | undefined
  StatutoryInstrumentYear?: string | undefined
  Title?: string | undefined
  UIN?: number | undefined
  UINWithAmendmentSuffix?: string | undefined
}

export const PublishedEarlyDayMotionDetailsSchema: v.GenericSchema<PublishedEarlyDayMotionDetailsType> =
  v.partial(
    v.object({
      AmendmentSuffix: v.string(),
      AmendmentToMotionId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Amendments: v.array(v.lazy(() => PublishedEarlyDayMotionDetailsSchema)),
      DateTabled: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      MemberId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      MotionText: v.string(),
      PrayingAgainstNegativeStatutoryInstrumentId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      PrimarySponsor: MemberForDateSchema,
      Sponsors: v.array(PublishedEarlyDayMotionSponsorSchema),
      SponsorsCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Status: v.picklist(['Published', 'Withdrawn']),
      StatusDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      StatutoryInstrumentNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      StatutoryInstrumentTitle: v.string(),
      StatutoryInstrumentYear: v.string(),
      Title: v.string(),
      UIN: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      UINWithAmendmentSuffix: v.string(),
    }),
  )

export type PublishedEarlyDayMotionDetails = v.InferOutput<
  typeof PublishedEarlyDayMotionDetailsSchema
>

export const ApiResponsePublishedEarlyDayMotionDetailsSchema = v.partial(
  v.object({
    Errors: v.array(v.string()),
    PagingInfo: PagingInfoSchema,
    Response: PublishedEarlyDayMotionDetailsSchema,
    StatusCode: v.picklist([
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
    ]),
    Success: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
)

export type ApiResponsePublishedEarlyDayMotionDetails = v.InferOutput<
  typeof ApiResponsePublishedEarlyDayMotionDetailsSchema
>

export const PublishedEarlyDayMotionQueryParametersSchema = v.partial(
  v.object({
    CurrentStatusDateEnd: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Early Day Motions where the current status has been set on or before the date provided. Date format YYYY-MM-DD.',
      ),
    ),
    CurrentStatusDateStart: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Early Day Motions where the current status has been set on or after the date provided. Date format YYYY-MM-DD.',
      ),
    ),
    EdmIds: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Early Day Motions with an ID in the list provided.'),
    ),
    IncludeSponsoredByMember: v.pipe(
      v.boolean(),
      v.description('Include Early Day Motions sponsored by Member specified'),
    ),
    IsPrayer: v.pipe(
      v.boolean(),
      v.description(
        'Early Day Motions which are a prayer against a Negative Statutory Instrument.',
      ),
    ),
    MemberId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Return Early Day Motions tabled by Member with ID provided.'),
    ),
    OrderBy: v.pipe(
      v.picklist([
        'DateTabledAsc',
        'DateTabledDesc',
        'TitleAsc',
        'TitleDesc',
        'SignatureCountAsc',
        'SignatureCountDesc',
      ]),
      v.description(
        'Order results by date tabled, title or signature count. Default is date tabled.',
      ),
    ),
    SearchTerm: v.pipe(
      v.string(),
      v.description('Early Day Motions where the title includes the search term provided.'),
    ),
    Skip: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of records to skip from the first, default is 0.'),
    ),
    Statuses: v.pipe(
      v.array(v.picklist(['Published', 'Withdrawn'])),
      v.description('Early Day Motions where current status is in the selected list.'),
    ),
    TabledEndDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Early Day Motions where the date tabled is on or before the date provided. Date format YYYY-MM-DD.',
      ),
    ),
    TabledStartDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Early Day Motions where the date tabled is on or after the date provided. Date format YYYY-MM-DD.',
      ),
    ),
    Take: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of records to return, default is 25, maximum is 100.'),
    ),
    UINWithAmendmentSuffix: v.pipe(
      v.string(),
      v.description('Early Day Motions with an UINWithAmendmentSuffix provided.'),
    ),
  }),
)

export type PublishedEarlyDayMotionQueryParameters = v.InferOutput<
  typeof PublishedEarlyDayMotionQueryParametersSchema
>

export const PublishedOralQuestionQueryParametersSchema = v.partial(
  v.object({
    AnsweringBodyIds: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Which answering body is to respond. A list of answering bodies can be found <a target="_blank" href="http://data.parliament.uk/membersdataplatform/services/mnis/referencedata/AnsweringBodies/">here</a>.',
      ),
    ),
    AnsweringDateEnd: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Oral Questions where the answering date has been set on or before the date provided. Date format YYYY-MM-DD.',
      ),
    ),
    AnsweringDateStart: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Oral Questions where the answering date has been set on or after the date provided. Date format YYYY-MM-DD.',
      ),
    ),
    AskingMemberIds: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'The ID of the member asking the question. Lists of member IDs for each house are available <a href="http://data.parliament.uk/membersdataplatform/services/mnis/members/query/house=Commons" target="_blank">Commons</a> and <a href="http://data.parliament.uk/membersdataplatform/services/mnis/members/query/house=Lords" target="_blank">Lords</a>.',
      ),
    ),
    OralQuestionTimeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Oral Questions where the question is within the question time with the ID provided',
      ),
    ),
    QuestionType: v.pipe(
      v.picklist(['Substantive', 'Topical']),
      v.description(
        'Oral Questions where the question type is the selected type, substantive or topical.',
      ),
    ),
    Skip: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of records to skip from the first, default is 0.'),
    ),
    Take: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of records to return, default is 25, maximum is 100.'),
    ),
    UINs: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'The UIN for the question - note that UINs reset at the start of each Parliamentary session.',
      ),
    ),
  }),
)

export type PublishedOralQuestionQueryParameters = v.InferOutput<
  typeof PublishedOralQuestionQueryParametersSchema
>

export const PublishedOralQuestionTimeQueryParametersSchema = v.partial(
  v.object({
    AnsweringBodyIds: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Which answering body is to respond. A list of answering bodies can be found <a target="_blank" href="http://data.parliament.uk/membersdataplatform/services/mnis/referencedata/AnsweringBodies/">here</a>.',
      ),
    ),
    AnsweringDateEnd: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Oral Questions Time where the answering date has been set on or before the date provided. Date format YYYY-MM-DD.',
      ),
    ),
    AnsweringDateStart: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Oral Questions Time where the answering date has been set on or after the date provided. Date format YYYY-MM-DD.',
      ),
    ),
    DeadlineDateEnd: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Oral Questions Time where the deadline date has been set on or before the date provided. Date format YYYY-MM-DD.',
      ),
    ),
    DeadlineDateStart: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Oral Questions Time where the deadline date has been set on or after the date provided. Date format YYYY-MM-DD.',
      ),
    ),
    OralQuestionTimeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Identifier of the OQT'),
    ),
    Skip: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of records to skip from the first, default is 0.'),
    ),
    Take: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of records to return, default is 25, maximum is 100.'),
    ),
  }),
)

export type PublishedOralQuestionTimeQueryParameters = v.InferOutput<
  typeof PublishedOralQuestionTimeQueryParametersSchema
>

export const getEarlyDayMotionIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiResponseListPublishedWrittenQuestionSchema,
})

export const getEarlyDayMotionsListHandler = defineHandler({
  query: v.partial(
    v.object({
      'parameters.edmIds': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      'parameters.uINWithAmendmentSuffix': v.string(),
      'parameters.searchTerm': v.string(),
      'parameters.currentStatusDateStart': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'parameters.currentStatusDateEnd': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'parameters.isPrayer': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'parameters.memberId': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'parameters.includeSponsoredByMember': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'parameters.tabledStartDate': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'parameters.tabledEndDate': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'parameters.statuses': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['Published', 'Withdrawn'])),
      ),
      'parameters.orderBy': v.picklist([
        'DateTabledAsc',
        'DateTabledDesc',
        'TitleAsc',
        'TitleDesc',
        'SignatureCountAsc',
        'SignatureCountDesc',
      ]),
      'parameters.skip': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'parameters.take': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ApiResponseListPublishedWrittenQuestionSchema,
})

export const getOralquestionsListHandler = defineHandler({
  query: v.partial(
    v.object({
      'parameters.answeringDateStart': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'parameters.answeringDateEnd': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'parameters.questionType': v.picklist(['Substantive', 'Topical']),
      'parameters.oralQuestionTimeId': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'parameters.askingMemberIds': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      'parameters.uINs': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      'parameters.answeringBodyIds': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      'parameters.skip': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'parameters.take': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ApiResponseListPublishedWrittenQuestionSchema,
})

export const getOralquestiontimesListHandler = defineHandler({
  query: v.partial(
    v.object({
      'parameters.answeringDateStart': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'parameters.answeringDateEnd': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'parameters.deadlineDateStart': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'parameters.deadlineDateEnd': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'parameters.oralQuestionTimeId': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'parameters.answeringBodyIds': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      'parameters.skip': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'parameters.take': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ApiResponseListPublishedWrittenQuestionSchema,
})
