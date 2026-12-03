import { Hono } from 'hono'
import {
  getPostDirectMailCampaignsHandler,
  postPostDirectMailCampaignsPriceHandler,
  postPostDirectMailCampaignsSendHandler,
  getPostDirectMailLocationsSearchCountryQQueryHandler,
  postPostLettersDetectAddressHandler,
  getPostLettersHistoryHandler,
  getPostLettersHistoryExportFilenameFilenameHandler,
  postPostLettersPriceHandler,
  postPostLettersSendHandler,
  getPostPostcardsExportFilenameFilenameHandler,
  getPostPostcardsHistoryHandler,
  postPostPostcardsPriceHandler,
  postPostPostcardsSendHandler,
  getPostReturnAddressesHandler,
  postPostReturnAddressesHandler,
  getPostReturnAddressesReturnAddressIdHandler,
  putPostReturnAddressesReturnAddressIdHandler,
  deletePostReturnAddressesReturnAddressIdHandler,
} from '../routes'

export const postHandler = new Hono()
  .get(
    '/post/direct-mail/campaigns',
    getPostDirectMailCampaignsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/post/direct-mail/campaigns/price',
    postPostDirectMailCampaignsPriceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/post/direct-mail/campaigns/send',
    postPostDirectMailCampaignsSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/post/direct-mail/locations/search/:country/?q=:query',
    getPostDirectMailLocationsSearchCountryQQueryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/post/letters/detect-address',
    postPostLettersDetectAddressHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/post/letters/history',
    getPostLettersHistoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/post/letters/history/export?filename=:filename',
    getPostLettersHistoryExportFilenameFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/post/letters/price',
    postPostLettersPriceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/post/letters/send',
    postPostLettersSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/post/postcards/export?filename=:filename',
    getPostPostcardsExportFilenameFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/post/postcards/history',
    getPostPostcardsHistoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/post/postcards/price',
    postPostPostcardsPriceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/post/postcards/send',
    postPostPostcardsSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/post/return-addresses',
    getPostReturnAddressesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/post/return-addresses',
    postPostReturnAddressesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/post/return-addresses/:return_address_id',
    getPostReturnAddressesReturnAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/post/return-addresses/:return_address_id',
    putPostReturnAddressesReturnAddressIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/post/return-addresses/:return_address_id',
    deletePostReturnAddressesReturnAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
