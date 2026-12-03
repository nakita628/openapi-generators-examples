import { initTRPC, TRPCError } from '@trpc/server'
import {
  AutoQRCodeSchema,
  ContactQRCodeSchema,
  CryptoPaymentQRCodeSchema,
  EmailQRCodeSchema,
  GeolocationQRCodeSchema,
  PhoneQRCodeSchema,
  SMSQRCodeSchema,
  TextQRCodeSchema,
  WiFiQRCodeSchema,
} from '../components'

const t = initTRPC.create()

export const qrcodeRouter = t.router({
  postQrcode: t.procedure.input(AutoQRCodeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQrcodeContact: t.procedure.input(ContactQRCodeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQrcodeCrypto: t.procedure.input(CryptoPaymentQRCodeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQrcodeEmail: t.procedure.input(EmailQRCodeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQrcodeGeo: t.procedure.input(GeolocationQRCodeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQrcodePhone: t.procedure.input(PhoneQRCodeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQrcodeSms: t.procedure.input(SMSQRCodeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQrcodeText: t.procedure.input(TextQRCodeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQrcodeWifi: t.procedure.input(WiFiQRCodeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
