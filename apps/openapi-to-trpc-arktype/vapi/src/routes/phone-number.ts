import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ByoPhoneNumberSchema,
  CreateByoPhoneNumberDTOSchema,
  CreateTelnyxPhoneNumberDTOSchema,
  CreateTwilioPhoneNumberDTOSchema,
  CreateVapiPhoneNumberDTOSchema,
  CreateVonagePhoneNumberDTOSchema,
  TelnyxPhoneNumberSchema,
  TwilioPhoneNumberSchema,
  UpdateByoPhoneNumberDTOSchema,
  UpdateTelnyxPhoneNumberDTOSchema,
  UpdateTwilioPhoneNumberDTOSchema,
  UpdateVapiPhoneNumberDTOSchema,
  UpdateVonagePhoneNumberDTOSchema,
  VapiPhoneNumberSchema,
  VonagePhoneNumberSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumberRouter = t.router({
  getPhoneNumber: t.procedure
    .input(
      type({
        'limit?': 'number >= 0 & number <= 1000',
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type(
        type(
          type(
            type(
              type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
                type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
              ),
            ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
          ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
        ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumber: t.procedure
    .input(
      type(
        type(
          type(
            type(type(CreateByoPhoneNumberDTOSchema).and({ provider: "'byo-phone-number'" })).or(
              type(CreateTwilioPhoneNumberDTOSchema).and({ provider: "'twilio'" }),
            ),
          ).or(type(CreateVonagePhoneNumberDTOSchema).and({ provider: "'vonage'" })),
        ).or(type(CreateVapiPhoneNumberDTOSchema).and({ provider: "'vapi'" })),
      ).or(type(CreateTelnyxPhoneNumberDTOSchema).and({ provider: "'telnyx'" })),
    )
    .output(
      type(
        type(
          type(
            type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
              type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
            ),
          ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
        ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
      ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumberId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(
      type(
        type(
          type(
            type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
              type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
            ),
          ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
        ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
      ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhoneNumberId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(
      type(
        type(
          type(
            type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
              type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
            ),
          ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
        ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
      ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPhoneNumberId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        body: type(
          type(
            type(
              type(type(UpdateByoPhoneNumberDTOSchema).and({ provider: "'byo-phone-number'" })).or(
                type(UpdateTwilioPhoneNumberDTOSchema).and({ provider: "'twilio'" }),
              ),
            ).or(type(UpdateVonagePhoneNumberDTOSchema).and({ provider: "'vonage'" })),
          ).or(type(UpdateVapiPhoneNumberDTOSchema).and({ provider: "'vapi'" })),
        ).or(type(UpdateTelnyxPhoneNumberDTOSchema).and({ provider: "'telnyx'" })),
      }),
    )
    .output(
      type(
        type(
          type(
            type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
              type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
            ),
          ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
        ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
      ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
