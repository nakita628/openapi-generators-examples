import { Elysia, t } from 'elysia'
import { SipPhonesModel } from './model'

export const sipPhones = new Elysia()
  .get('/sip_phones', ({ query }) => { throw new Error('Not implemented') }, {
    query: SipPhonesModel.listSipPhonesQuery,
    response: { 200: SipPhonesModel.listSipPhonesResponse200, 400: t.Void() },
    detail: {
      tags: ['SIP Phone'],
      summary: 'List SIP phones',
      description:
        'Zoom’s Phone System Integration (PSI), also referred as SIP phones, enables an organization to leverage the Zoom client to complete a softphone registration to supported premise based PBX system. End users will have the ability to have softphone functionality within a single client while maintaining a comparable interface to Zoom Phone. Use this API to list SIP phones on an account.<br><br>\n**Prerequisites**:\n* Currently only supported on Cisco and Avaya PBX systems. \n* User must enable SIP Phone Integration by contacting the [Sales](https://zoom.us/contactsales) team.<br> **Scope:** `sip_phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n',
      operationId: 'listSipPhones',
      security: [{ OAuth: [] }],
    },
  })
  .post('/sip_phones', ({ body }) => { throw new Error('Not implemented') }, {
    body: SipPhonesModel.createSIPPhoneBody,
    response: { 201: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['SIP Phone'],
      summary: 'Enable SIP phone',
      description:
        'Zoom’s Phone System Integration (PSI), also referred as SIP phones, enables an organization to leverage the Zoom client to complete a softphone registration to supported premise based PBX system. End users will have the ability to have softphone functionality within a single client while maintaining a comparable interface to Zoom Phone. Use this API to enable a user to use SIP phone.<br><br>\n**Prerequisites**:\n* Currently only supported on Cisco and Avaya PBX systems. \n* The account owner or account admin must first enable SIP Phone Integration by contacting the [Sales](https://zoom.us/contactsales) team.<br> **Scope:** `sip_phone:write:admin`\n<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'createSIPPhone',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/sip_phones/:phoneId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SipPhonesModel.deleteSIPPhoneParams,
    response: { 200: t.Void(), 204: SipPhonesModel.deleteSIPPhoneResponse204, 300: t.Void() },
    detail: {
      tags: ['SIP Phone'],
      summary: 'Delete SIP phone',
      description:
        'Zoom’s Phone System Integration (PSI), also referred as SIP phones, enables an organization to leverage the Zoom client to complete a softphone registration to supported premise based PBX system. End users will have the ability to have softphone functionality within a single client while maintaining a comparable interface to Zoom Phone. Use this API to delete a specific SIP phone on a Zoom account.<br><br>\n**Prerequisites**:\n* Currently only supported on Cisco and Avaya PBX systems. \n* User must enable SIP Phone Integration by contacting the [Sales](https://zoom.us/contactsales) team.<br> **Scope:** `sip_phone:read:admin`\n<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'deleteSIPPhone',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/sip_phones/:phoneId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SipPhonesModel.updateSIPPhoneParams,
    body: SipPhonesModel.updateSIPPhoneBody,
    response: {
      200: t.Void(),
      204: SipPhonesModel.updateSIPPhoneResponse204,
      300: t.Void(),
      400: t.Void(),
    },
    detail: {
      tags: ['SIP Phone'],
      summary: 'Update SIP phone',
      description:
        'Zoom’s Phone System Integration (PSI), also referred as SIP phones, enables an organization to leverage the Zoom client to complete a softphone registration to supported premise based PBX system. End users will have the ability to have softphone functionality within a single client while maintaining a comparable interface to Zoom Phone. Use this API to update information of a specific SIP Phone on a Zoom account.<br><br>\n**Prerequisites**:\n* Currently only supported on Cisco and Avaya PBX systems. \n* The account owner or account admin must first enable SIP Phone Integration by contacting the [Sales](https://zoom.us/contactsales) team.<br> **Scope:** `sip_phone:write:admin`\n<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'updateSIPPhone',
      security: [{ OAuth: [] }],
    },
  })
