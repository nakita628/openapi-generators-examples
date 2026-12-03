import { Hono } from 'hono'
import {
  putEmailAddressVerifyEmailAddressIdSendHandler,
  putEmailAddressVerifyEmailAddressIdVerifyActivationTokenHandler,
  getEmailAddressesHandler,
  postEmailAddressesHandler,
  getEmailAddressesEmailAddressIdHandler,
  deleteEmailAddressesEmailAddressIdHandler,
  getEmailHistoryHandler,
  getEmailHistoryExportFilenameFilenameHandler,
  getEmailMasterTemplatesHandler,
  getEmailMasterTemplatesCategoriesHandler,
  getEmailMasterTemplatesCategoriesCategoryIdHandler,
  getEmailMasterTemplatesCategoriesCategoryIdMasterTemplatesHandler,
  getEmailMasterTemplatesTemplateIdHandler,
  postEmailPriceHandler,
  postEmailReceiptsHandler,
  postEmailSendHandler,
  getEmailTemplatesHandler,
  postEmailTemplatesHandler,
  postEmailTemplatesImagesTemplateIdHandler,
  getEmailTemplatesTemplateIdHandler,
  putEmailTemplatesTemplateIdHandler,
  deleteEmailTemplatesTemplateIdHandler,
} from '../routes'

export const emailHandler = new Hono()
  .put(
    '/email/address-verify/:email_address_id/send',
    putEmailAddressVerifyEmailAddressIdSendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/email/address-verify/:email_address_id/verify/:activation_token',
    putEmailAddressVerifyEmailAddressIdVerifyActivationTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email/addresses',
    getEmailAddressesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/email/addresses',
    postEmailAddressesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email/addresses/:email_address_id',
    getEmailAddressesEmailAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/email/addresses/:email_address_id',
    deleteEmailAddressesEmailAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email/history',
    getEmailHistoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email/history/export?filename=:filename',
    getEmailHistoryExportFilenameFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email/master-templates',
    getEmailMasterTemplatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email/master-templates-categories',
    getEmailMasterTemplatesCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email/master-templates-categories/:category_id',
    getEmailMasterTemplatesCategoriesCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email/master-templates-categories/:category_id/master-templates',
    getEmailMasterTemplatesCategoriesCategoryIdMasterTemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email/master-templates/:template_id',
    getEmailMasterTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/email/price',
    postEmailPriceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/email/receipts',
    postEmailReceiptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/email/send',
    postEmailSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email/templates',
    getEmailTemplatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/email/templates',
    postEmailTemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/email/templates-images/:template_id',
    postEmailTemplatesImagesTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email/templates/:template_id',
    getEmailTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/email/templates/:template_id',
    putEmailTemplatesTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/email/templates/:template_id',
    deleteEmailTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
