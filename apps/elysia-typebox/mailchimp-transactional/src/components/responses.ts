import { t } from 'elysia'
import {
  ErrorSchema,
  ExportNotFoundErrorSchema,
  IPInvalidCustomDnsErrorSchema,
  IPInvalidDeletePoolErrorSchema,
  IPInvalidEmptyDefaultPoolErrorSchema,
  IPNotFoundErrorSchema,
  IPOrPoolNotFoundErrorSchema,
  IPPoolNotFoundErrorSchema,
  InboundDomainNotFoundErrorSchema,
  InboundRouteNotFoundErrorSchema,
  InvalidKeyErrorSchema,
  MctemplateInvalidVersionErrorSchema,
  MctemplateNotFoundErrorSchema,
  MessageNotFoundErrorSchema,
  MessageServiceUnavailableErrorSchema,
  MessageSmsSubaccountNotFoundErrorSchema,
  MessageSubaccountNotFoundErrorSchema,
  MetadataNotFoundErrorSchema,
  PaymentRequiredErrorSchema,
  RejectEmailNotFoundErrorSchema,
  RejectPhoneNotFoundErrorSchema,
  RejectSubaccountNotFoundErrorSchema,
  RequestLimitExceededErrorSchema,
  SenderCannotDeleteVerifiedErrorSchema,
  SenderDomainNotFoundErrorSchema,
  SenderNotFoundErrorSchema,
  ServerErrorSchema,
  SubaccountNotFoundErrorSchema,
  TagInvalidNameErrorSchema,
  TemplateInvalidDataErrorSchema,
  TemplateNotFoundErrorSchema,
  UrlCannotDeleteVerifiedErrorSchema,
  UrlInvalidDomainErrorSchema,
  UrlNotFoundErrorSchema,
  ValidationErrorSchema,
  WebhookNotFoundErrorSchema,
} from './schemas'

export const ExportNotFoundResponseSchema = ExportNotFoundErrorSchema

export const IPInvalidCustomDnsResponseSchema = IPInvalidCustomDnsErrorSchema

export const IPInvalidDeletePoolResponseSchema = IPInvalidDeletePoolErrorSchema

export const IPInvalidEmptyDefaultPoolResponseSchema = IPInvalidEmptyDefaultPoolErrorSchema

export const IPNotFoundResponseSchema = IPNotFoundErrorSchema

export const IPOrPoolNotFoundResponseSchema = IPOrPoolNotFoundErrorSchema

export const IPPoolNotFoundResponseSchema = IPPoolNotFoundErrorSchema

export const InboundDomainNotFoundResponseSchema = InboundDomainNotFoundErrorSchema

export const InboundRouteNotFoundResponseSchema = InboundRouteNotFoundErrorSchema

export const UnauthorizedResponseSchema = InvalidKeyErrorSchema

export const MctemplateInvalidVersionResponseSchema = MctemplateInvalidVersionErrorSchema

export const MctemplateNotFoundResponseSchema = MctemplateNotFoundErrorSchema

export const MessageNotFoundResponseSchema = MessageNotFoundErrorSchema

export const MessageServiceUnavailableResponseSchema = MessageServiceUnavailableErrorSchema

export const MessageSmsSubaccountNotFoundResponseSchema = MessageSmsSubaccountNotFoundErrorSchema

export const MessageSubaccountNotFoundResponseSchema = MessageSubaccountNotFoundErrorSchema

export const MessageTemplateOrSubaccountNotFoundResponseSchema = t.Union([ErrorSchema, ErrorSchema])

export const MetadataNotFoundResponseSchema = MetadataNotFoundErrorSchema

export const PaymentRequiredResponseSchema = PaymentRequiredErrorSchema

export const RejectEmailNotFoundResponseSchema = RejectEmailNotFoundErrorSchema

export const RejectPhoneNotFoundResponseSchema = RejectPhoneNotFoundErrorSchema

export const RejectSubaccountNotFoundResponseSchema = RejectSubaccountNotFoundErrorSchema

export const RateLimitedResponseSchema = RequestLimitExceededErrorSchema

export const SenderCannotDeleteVerifiedResponseSchema = SenderCannotDeleteVerifiedErrorSchema

export const SenderDomainNotFoundResponseSchema = SenderDomainNotFoundErrorSchema

export const SenderNotFoundResponseSchema = SenderNotFoundErrorSchema

export const ServerErrorResponseSchema = ServerErrorSchema

export const SubaccountNotFoundResponseSchema = SubaccountNotFoundErrorSchema

export const TagInvalidNameResponseSchema = TagInvalidNameErrorSchema

export const TemplateInvalidDataResponseSchema = TemplateInvalidDataErrorSchema

export const TemplateNotFoundResponseSchema = TemplateNotFoundErrorSchema

export const UrlCannotDeleteVerifiedResponseSchema = UrlCannotDeleteVerifiedErrorSchema

export const UrlInvalidDomainResponseSchema = UrlInvalidDomainErrorSchema

export const UrlNotFoundResponseSchema = UrlNotFoundErrorSchema

export const ValidationErrorResponseSchema = ValidationErrorSchema

export const WebhookNotFoundResponseSchema = WebhookNotFoundErrorSchema
