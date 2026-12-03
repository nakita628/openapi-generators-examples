import { t } from 'elysia'
import {
  AddressDeletionSchema,
  AddressSchema,
  BankAccountSchema,
  BankDeletionSchema,
  BookletDeletionSchema,
  BookletSchema,
  BuckslipDeletionSchema,
  CampaignSchema,
  CardDeletionSchema,
  CheckDeletionSchema,
  CheckSchema,
  CmpIdSchema,
  ErrorSchema,
  EventsSchema,
  IdentityValidationSchema,
  IntlVerificationSchema,
  IntlVerificationsSchema,
  LetterDeletionSchema,
  LetterSchema,
  ListSchema,
  PostcardDeletionSchema,
  PostcardSchema,
  ResponseSchema,
  ReverseGeocodeSchema,
  SelfMailerDeletionSchema,
  SelfMailerSchema,
  SnapPackDeletionSchema,
  SnapPackSchema,
  TemplateDeletionSchema,
  TemplateSchema,
  TemplateVersionDeletionSchema,
  TemplateVersionSchema,
  TrackingEventCertifiedSchema,
  TrackingEventNormalSchema,
  UploadSchema,
  UsAutocompletionsSchema,
  UsVerificationSchema,
  UsVerificationsSchema,
  ZipSchema,
} from './schemas'

export const _404ResponseSchema = ErrorSchema

export const AddressErrorResponseSchema = ErrorSchema

export const AllAddressesResponseSchema = t.Intersect([
  ListSchema,
  t.Object({ data: t.Optional(t.Array(AddressSchema, { description: 'list of addresses' })) }),
])

export const PostAddressResponseSchema = AddressSchema

export const AddressResponseSchema = AddressSchema

export const AddressDeletedResponseSchema = AddressDeletionSchema

export const BankAccountErrorResponseSchema = ErrorSchema

export const PostBankAccountResponseSchema = t.Void()

export const BankAccountDeletedResponseSchema = BankDeletionSchema

export const AllBankAccountsResponseSchema = t.Intersect([
  ListSchema,
  t.Object({
    data: t.Optional(t.Array(BankAccountSchema, { description: 'list of bank_accounts' })),
  }),
])

export const BillingGroupListErrorResponseSchema = ErrorSchema

export const BillingGroupErrorResponseSchema = ErrorSchema

export const PostBillingGroupResponseSchema = t.Void()

export const MailpieceErrorResponseSchema = ErrorSchema

export const BookletDeletedResponseSchema = BookletDeletionSchema

export const AllBookletsResponseSchema = t.Intersect([
  ListSchema,
  t.Object({ data: t.Optional(t.Array(BookletSchema, { description: 'list of booklets' })) }),
])

export const PostBookletResponseSchema = t.Void()

export const BuckslipErrorResponseSchema = ErrorSchema

export const BuckslipDeletedResponseSchema = BuckslipDeletionSchema

export const BuckslipOrderErrorResponseSchema = ErrorSchema

export const UsVerificationsErrorResponseSchema = ErrorSchema

export const BulkUsVerificationsResponseSchema = UsVerificationsSchema

export const IntlVerificationsErrorResponseSchema = ErrorSchema

export const BulkIntlVerificationsResponseSchema = IntlVerificationsSchema

export const AllCampaignsResponseSchema = t.Intersect([
  ListSchema,
  t.Object({ data: t.Optional(t.Array(CampaignSchema, { description: 'list of campaigns' })) }),
])

export const CampaignsErrorResponseSchema = ErrorSchema

export const CampaignDeletedResponseSchema = t.Object(
  {
    id: t.Optional(CmpIdSchema),
    deleted: t.Optional(
      t.Boolean({ description: 'True if the resource has been successfully deleted.' }),
    ),
  },
  {
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export const CardDeletedResponseSchema = CardDeletionSchema

export const CardOrderErrorResponseSchema = ErrorSchema

export const AllChecksResponseSchema = t.Intersect([
  ListSchema,
  t.Object({ data: t.Optional(t.Array(CheckSchema, { description: 'list of checks' })) }),
])

export const PostCheckResponseSchema = t.Void()

export const CheckCanceledResponseSchema = CheckDeletionSchema

export const CreativesErrorResponseSchema = ErrorSchema

export const IdentityValidationErrorResponseSchema = ErrorSchema

export const IdentityValidationResponseSchema = IdentityValidationSchema

export const AllInformedDeliveryCampaignsResponseSchema = t.Intersect([
  ListSchema,
  t.Object({
    data: t.Optional(
      t.Array(ResponseSchema, { description: 'list of Informed Delivery campaigns' }),
    ),
  }),
])

export const Writeable422ResponseSchema = ErrorSchema

export const IntlVerificationsResponseSchema = IntlVerificationSchema

export const LetterDeletedResponseSchema = LetterDeletionSchema

export const AllLettersResponseSchema = t.Intersect([
  ListSchema,
  t.Object({ data: t.Optional(t.Array(LetterSchema, { description: 'list of letters' })) }),
])

export const PostLetterResponseSchema = t.Void()

export const PostcardDeletedResponseSchema = PostcardDeletionSchema

export const AllPostcardsResponseSchema = t.Intersect([
  ListSchema,
  t.Object({ data: t.Optional(t.Array(PostcardSchema, { description: 'list of postcards' })) }),
])

export const PostPostcardResponseSchema = t.Void()

export const PostResourceProofResponseSchema = t.Void()

export const SelfMailerDeletedResponseSchema = SelfMailerDeletionSchema

export const AllSelfMailersResponseSchema = t.Intersect([
  ListSchema,
  t.Object({
    data: t.Optional(t.Array(SelfMailerSchema, { description: 'list of self_mailers' })),
  }),
])

export const PostSelfMailerResponseSchema = t.Void()

export const SnapPackDeletedResponseSchema = SnapPackDeletionSchema

export const AllSnapPacksResponseSchema = t.Intersect([
  ListSchema,
  t.Object({ data: t.Optional(t.Array(SnapPackSchema, { description: 'list of snap_packs' })) }),
])

export const PostSnapPackResponseSchema = t.Void()

export const TemplateErrorResponseSchema = ErrorSchema

export const PostTemplateVersionResponseSchema = t.Void()

export const TemplateVersionDeletedResponseSchema = TemplateVersionDeletionSchema

export const AllTemplateVersionsResponseSchema = t.Intersect([
  ListSchema,
  t.Object({
    data: t.Optional(t.Array(TemplateVersionSchema, { description: 'list of template versions' })),
  }),
])

export const TemplateDeletedResponseSchema = TemplateDeletionSchema

export const AllTemplatesResponseSchema = t.Intersect([
  ListSchema,
  t.Object({ data: t.Optional(t.Array(TemplateSchema, { description: 'list of templates' })) }),
])

export const AllUploadsResponseSchema = t.Array(UploadSchema)

export const UploadValidationErrorResponseSchema = t.Object(
  {
    detail: t.Optional(
      t.Array(
        t.Object(
          {
            loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
              title: 'Location',
            }),
            msg: t.String({ title: 'Message' }),
            type: t.String({ title: 'Error Type' }),
          },
          { title: 'ValidationError' },
        ),
        { title: 'Detail' },
      ),
    ),
  },
  { title: 'HTTPValidationError' },
)

export const UploadNotFoundResponseSchema = ErrorSchema

export const UploadExportErrorResponseSchema = t.Object(
  {
    code: t.UnionEnum([400, 404], {
      description: 'A conventional HTTP status code',
      default: undefined,
    }),
    message: t.String({
      description: 'A human-readable message with more details about the error',
    }),
    errors: t.Array(t.String(), {
      description: 'An array of pre-defined strings that identify an error',
    }),
  },
  {
    example: {
      code: 400,
      message: "Invalid body, check 'errors' property for more info.",
      errors: ['type must be a string'],
    },
  },
)

export const UsAutocompletionsErrorResponseSchema = ErrorSchema

export const UsAutocompletionsResponseSchema = UsAutocompletionsSchema

export const ReverseGeocodeLookupsErrorResponseSchema = ErrorSchema

export const ReverseGeocodeLookupsResponseSchema = ReverseGeocodeSchema

export const UsVerificationsResponseSchema = UsVerificationSchema

export const ZipLookupsErrorResponseSchema = ErrorSchema

export const ZipLookupsResponseSchema = ZipSchema

export const EventsResponseSchema = EventsSchema

export const TrackingEventsResponseSchema = t.Union([
  TrackingEventNormalSchema,
  TrackingEventCertifiedSchema,
])
