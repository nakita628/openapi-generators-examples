import { Schema } from 'effect'

export const StatusCountSchema = Schema.Struct({
  Count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  StatusId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'StatusCount' })

export type StatusCount = Schema.Schema.Type<typeof StatusCountSchema>

export const PagingInfoSchema = Schema.Struct({
  GlobalStatusCounts: Schema.optionalKey(Schema.Array(StatusCountSchema)),
  GlobalTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  StatusCounts: Schema.optionalKey(Schema.Array(StatusCountSchema)),
  Take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Total: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'PagingInfo' })

export type PagingInfo = Schema.Schema.Type<typeof PagingInfoSchema>

export const MemberForDateSchema = Schema.Struct({
  Constituency: Schema.optionalKey(Schema.String),
  ListAs: Schema.optionalKey(Schema.String),
  MnisId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Name: Schema.optionalKey(Schema.String),
  Party: Schema.optionalKey(Schema.String),
  PartyColour: Schema.optionalKey(Schema.String),
  PartyId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PhotoUrl: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  PimsId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'MemberForDate' })

export type MemberForDate = Schema.Schema.Type<typeof MemberForDateSchema>

export const PublishedEarlyDayMotionSchema = Schema.Struct({
  AmendmentSuffix: Schema.optionalKey(Schema.String),
  AmendmentToMotionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  DateTabled: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MemberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MotionText: Schema.optionalKey(Schema.String),
  PrayingAgainstNegativeStatutoryInstrumentId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()),
  ),
  PrimarySponsor: Schema.optionalKey(MemberForDateSchema),
  SponsorsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Status: Schema.optionalKey(Schema.Literals(['Published', 'Withdrawn'])),
  StatusDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  StatutoryInstrumentNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  StatutoryInstrumentTitle: Schema.optionalKey(Schema.String),
  StatutoryInstrumentYear: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(Schema.String),
  UIN: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  UINWithAmendmentSuffix: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PublishedEarlyDayMotion' })

export type PublishedEarlyDayMotion = Schema.Schema.Type<typeof PublishedEarlyDayMotionSchema>

export const ApiResponseListPublishedEarlyDayMotionSchema = Schema.Struct({
  Errors: Schema.optionalKey(Schema.Array(Schema.String)),
  PagingInfo: Schema.optionalKey(PagingInfoSchema),
  Response: Schema.optionalKey(Schema.Array(PublishedEarlyDayMotionSchema)),
  StatusCode: Schema.optionalKey(
    Schema.Literals([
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
  ),
  Success: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
}).annotate({ identifier: 'ApiResponse_List_PublishedEarlyDayMotion_' })

export type ApiResponseListPublishedEarlyDayMotion = Schema.Schema.Type<
  typeof ApiResponseListPublishedEarlyDayMotionSchema
>

export const PublishedOralQuestionTimeSchema = Schema.Struct({
  AnsweringBodyNames: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  AnsweringMinisterTitles: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  AnsweringWhen: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  DeadlineWhen: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  SubstantiveTime: Schema.optionalKey(Schema.String),
  TopicalTime: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PublishedOralQuestionTime' })

export type PublishedOralQuestionTime = Schema.Schema.Type<typeof PublishedOralQuestionTimeSchema>

export const ApiResponseListPublishedOralQuestionTimeSchema = Schema.Struct({
  Errors: Schema.optionalKey(Schema.Array(Schema.String)),
  PagingInfo: Schema.optionalKey(PagingInfoSchema),
  Response: Schema.optionalKey(Schema.Array(PublishedOralQuestionTimeSchema)),
  StatusCode: Schema.optionalKey(
    Schema.Literals([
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
  ),
  Success: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
}).annotate({ identifier: 'ApiResponse_List_PublishedOralQuestionTime_' })

export type ApiResponseListPublishedOralQuestionTime = Schema.Schema.Type<
  typeof ApiResponseListPublishedOralQuestionTimeSchema
>

export const PublishedOralQuestionSchema = Schema.Struct({
  AnsweringBody: Schema.optionalKey(Schema.String),
  AnsweringBodyId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  AnsweringMinister: Schema.optionalKey(MemberForDateSchema),
  AnsweringMinisterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  AnsweringMinisterTitle: Schema.optionalKey(Schema.String),
  AnsweringWhen: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  AskingMember: Schema.optionalKey(MemberForDateSchema),
  AskingMemberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  DeclarableInterestDetail: Schema.optionalKey(Schema.String),
  HansardLink: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  QuestionText: Schema.optionalKey(Schema.String),
  QuestionType: Schema.optionalKey(Schema.Literals(['Substantive', 'Topical'])),
  RemovedFromToBeAskedWhen: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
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
  ),
  TabledWhen: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  UIN: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'PublishedOralQuestion' })

export type PublishedOralQuestion = Schema.Schema.Type<typeof PublishedOralQuestionSchema>

export const ApiResponseListPublishedOralQuestionSchema = Schema.Struct({
  Errors: Schema.optionalKey(Schema.Array(Schema.String)),
  PagingInfo: Schema.optionalKey(PagingInfoSchema),
  Response: Schema.optionalKey(Schema.Array(PublishedOralQuestionSchema)),
  StatusCode: Schema.optionalKey(
    Schema.Literals([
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
  ),
  Success: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
}).annotate({ identifier: 'ApiResponse_List_PublishedOralQuestion_' })

export type ApiResponseListPublishedOralQuestion = Schema.Schema.Type<
  typeof ApiResponseListPublishedOralQuestionSchema
>

export const PublishedWrittenQuestionSchema = Schema.Struct({
  Answer: Schema.optionalKey(Schema.String),
  AnsweredWhen: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  AnsweringBody: Schema.optionalKey(Schema.String),
  AnsweringBodyId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  AnsweringMinister: Schema.optionalKey(MemberForDateSchema),
  AnsweringMinisterId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  AnsweringMinisterTitle: Schema.optionalKey(Schema.String),
  AskingMember: Schema.optionalKey(MemberForDateSchema),
  AskingMemberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  DueForAnswer: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  QuestionText: Schema.optionalKey(Schema.String),
  QuestionType: Schema.optionalKey(Schema.Literals(['NamedDay', 'Ordinary'])),
  TabledWhen: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  UIN: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'PublishedWrittenQuestion' })

export type PublishedWrittenQuestion = Schema.Schema.Type<typeof PublishedWrittenQuestionSchema>

export const ApiResponseListPublishedWrittenQuestionSchema = Schema.Struct({
  Errors: Schema.optionalKey(Schema.Array(Schema.String)),
  PagingInfo: Schema.optionalKey(PagingInfoSchema),
  Response: Schema.optionalKey(Schema.Array(PublishedWrittenQuestionSchema)),
  StatusCode: Schema.optionalKey(
    Schema.Literals([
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
  ),
  Success: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
}).annotate({ identifier: 'ApiResponse_List_PublishedWrittenQuestion_' })

export type ApiResponseListPublishedWrittenQuestion = Schema.Schema.Type<
  typeof ApiResponseListPublishedWrittenQuestionSchema
>

export const ApiResponseObjectSchema = Schema.Struct({
  Errors: Schema.optionalKey(Schema.Array(Schema.String)),
  PagingInfo: Schema.optionalKey(PagingInfoSchema),
  Response: Schema.optionalKey(Schema.Struct({})),
  StatusCode: Schema.optionalKey(
    Schema.Literals([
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
  ),
  Success: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
}).annotate({ identifier: 'ApiResponse_Object_' })

export type ApiResponseObject = Schema.Schema.Type<typeof ApiResponseObjectSchema>

export const PublishedEarlyDayMotionSponsorSchema = Schema.Struct({
  CreatedWhen: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  IsWithdrawn: Schema.optionalKey(Schema.Boolean),
  Member: Schema.optionalKey(MemberForDateSchema),
  MemberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  SponsoringOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  WithdrawnDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'PublishedEarlyDayMotionSponsor' })

export type PublishedEarlyDayMotionSponsor = Schema.Schema.Type<
  typeof PublishedEarlyDayMotionSponsorSchema
>

type PublishedEarlyDayMotionDetailsType = {
  AmendmentSuffix?: string
  AmendmentToMotionId?: number
  Amendments?: readonly PublishedEarlyDayMotionDetailsType[]
  DateTabled?: string
  Id?: number
  MemberId?: number
  MotionText?: string
  PrayingAgainstNegativeStatutoryInstrumentId?: number
  PrimarySponsor?: Schema.Schema.Type<typeof MemberForDateSchema>
  Sponsors?: readonly Schema.Schema.Type<typeof PublishedEarlyDayMotionSponsorSchema>[]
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

export const PublishedEarlyDayMotionDetailsSchema: Schema.Codec<
  PublishedEarlyDayMotionDetailsType,
  unknown
> = Schema.Struct({
  AmendmentSuffix: Schema.optionalKey(Schema.String),
  AmendmentToMotionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Amendments: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => PublishedEarlyDayMotionDetailsSchema)),
  ),
  DateTabled: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MemberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  MotionText: Schema.optionalKey(Schema.String),
  PrayingAgainstNegativeStatutoryInstrumentId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()),
  ),
  PrimarySponsor: Schema.optionalKey(MemberForDateSchema),
  Sponsors: Schema.optionalKey(Schema.Array(PublishedEarlyDayMotionSponsorSchema)),
  SponsorsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Status: Schema.optionalKey(Schema.Literals(['Published', 'Withdrawn'])),
  StatusDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  StatutoryInstrumentNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  StatutoryInstrumentTitle: Schema.optionalKey(Schema.String),
  StatutoryInstrumentYear: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(Schema.String),
  UIN: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  UINWithAmendmentSuffix: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PublishedEarlyDayMotionDetails' })

export type PublishedEarlyDayMotionDetails = Schema.Schema.Type<
  typeof PublishedEarlyDayMotionDetailsSchema
>

export const ApiResponsePublishedEarlyDayMotionDetailsSchema = Schema.Struct({
  Errors: Schema.optionalKey(Schema.Array(Schema.String)),
  PagingInfo: Schema.optionalKey(PagingInfoSchema),
  Response: Schema.optionalKey(PublishedEarlyDayMotionDetailsSchema),
  StatusCode: Schema.optionalKey(
    Schema.Literals([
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
  ),
  Success: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
}).annotate({ identifier: 'ApiResponse_PublishedEarlyDayMotionDetails_' })

export type ApiResponsePublishedEarlyDayMotionDetails = Schema.Schema.Type<
  typeof ApiResponsePublishedEarlyDayMotionDetailsSchema
>

export const PublishedEarlyDayMotionQueryParametersSchema = Schema.Struct({
  CurrentStatusDateEnd: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Early Day Motions where the current status has been set on or before the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  CurrentStatusDateStart: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Early Day Motions where the current status has been set on or after the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  EdmIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Early Day Motions with an ID in the list provided.',
    }),
  ),
  IncludeSponsoredByMember: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Include Early Day Motions sponsored by Member specified',
    }),
  ),
  IsPrayer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Early Day Motions which are a prayer against a Negative Statutory Instrument.',
    }),
  ),
  MemberId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Return Early Day Motions tabled by Member with ID provided.',
    }),
  ),
  OrderBy: Schema.optionalKey(
    Schema.Literals([
      'DateTabledAsc',
      'DateTabledDesc',
      'TitleAsc',
      'TitleDesc',
      'SignatureCountAsc',
      'SignatureCountDesc',
    ]).annotate({
      description:
        'Order results by date tabled, title or signature count. Default is date tabled.',
    }),
  ),
  SearchTerm: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Early Day Motions where the title includes the search term provided.',
    }),
  ),
  Skip: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of records to skip from the first, default is 0.',
    }),
  ),
  Statuses: Schema.optionalKey(
    Schema.Array(Schema.Literals(['Published', 'Withdrawn'])).annotate({
      description: 'Early Day Motions where current status is in the selected list.',
    }),
  ),
  TabledEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Early Day Motions where the date tabled is on or before the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  TabledStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Early Day Motions where the date tabled is on or after the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  Take: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of records to return, default is 25, maximum is 100.',
    }),
  ),
  UINWithAmendmentSuffix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Early Day Motions with an UINWithAmendmentSuffix provided.',
    }),
  ),
}).annotate({ identifier: 'PublishedEarlyDayMotionQueryParameters' })

export type PublishedEarlyDayMotionQueryParameters = Schema.Schema.Type<
  typeof PublishedEarlyDayMotionQueryParametersSchema
>

export const PublishedOralQuestionQueryParametersSchema = Schema.Struct({
  AnsweringBodyIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Which answering body is to respond. A list of answering bodies can be found <a target="_blank" href="http://data.parliament.uk/membersdataplatform/services/mnis/referencedata/AnsweringBodies/">here</a>.',
    }),
  ),
  AnsweringDateEnd: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Oral Questions where the answering date has been set on or before the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  AnsweringDateStart: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Oral Questions where the answering date has been set on or after the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  AskingMemberIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The ID of the member asking the question. Lists of member IDs for each house are available <a href="http://data.parliament.uk/membersdataplatform/services/mnis/members/query/house=Commons" target="_blank">Commons</a> and <a href="http://data.parliament.uk/membersdataplatform/services/mnis/members/query/house=Lords" target="_blank">Lords</a>.',
    }),
  ),
  OralQuestionTimeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Oral Questions where the question is within the question time with the ID provided',
    }),
  ),
  QuestionType: Schema.optionalKey(
    Schema.Literals(['Substantive', 'Topical']).annotate({
      description:
        'Oral Questions where the question type is the selected type, substantive or topical.',
    }),
  ),
  Skip: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of records to skip from the first, default is 0.',
    }),
  ),
  Take: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of records to return, default is 25, maximum is 100.',
    }),
  ),
  UINs: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The UIN for the question - note that UINs reset at the start of each Parliamentary session.',
    }),
  ),
}).annotate({ identifier: 'PublishedOralQuestionQueryParameters' })

export type PublishedOralQuestionQueryParameters = Schema.Schema.Type<
  typeof PublishedOralQuestionQueryParametersSchema
>

export const PublishedOralQuestionTimeQueryParametersSchema = Schema.Struct({
  AnsweringBodyIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Which answering body is to respond. A list of answering bodies can be found <a target="_blank" href="http://data.parliament.uk/membersdataplatform/services/mnis/referencedata/AnsweringBodies/">here</a>.',
    }),
  ),
  AnsweringDateEnd: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Oral Questions Time where the answering date has been set on or before the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  AnsweringDateStart: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Oral Questions Time where the answering date has been set on or after the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  DeadlineDateEnd: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Oral Questions Time where the deadline date has been set on or before the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  DeadlineDateStart: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Oral Questions Time where the deadline date has been set on or after the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  OralQuestionTimeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Identifier of the OQT' }),
  ),
  Skip: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of records to skip from the first, default is 0.',
    }),
  ),
  Take: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of records to return, default is 25, maximum is 100.',
    }),
  ),
}).annotate({ identifier: 'PublishedOralQuestionTimeQueryParameters' })

export type PublishedOralQuestionTimeQueryParameters = Schema.Schema.Type<
  typeof PublishedOralQuestionTimeQueryParametersSchema
>
