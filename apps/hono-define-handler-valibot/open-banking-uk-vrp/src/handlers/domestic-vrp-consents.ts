import { Hono } from 'hono'
import {
  postDomesticVrpConsentsHandler,
  getDomesticVrpConsentsConsentIdHandler,
  putDomesticVrpConsentsConsentIdHandler,
  deleteDomesticVrpConsentsConsentIdHandler,
  patchDomesticVrpConsentsConsentIdHandler,
  postDomesticVrpConsentsConsentIdFundsConfirmationHandler,
} from '../routes'

export const domesticVrpConsentsHandler = new Hono()
  .post(
    '/domestic-vrp-consents',
    postDomesticVrpConsentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domestic-vrp-consents/:ConsentId',
    getDomesticVrpConsentsConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/domestic-vrp-consents/:ConsentId',
    putDomesticVrpConsentsConsentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/domestic-vrp-consents/:ConsentId',
    deleteDomesticVrpConsentsConsentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/domestic-vrp-consents/:ConsentId',
    patchDomesticVrpConsentsConsentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domestic-vrp-consents/:ConsentId/funds-confirmation',
    postDomesticVrpConsentsConsentIdFundsConfirmationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
