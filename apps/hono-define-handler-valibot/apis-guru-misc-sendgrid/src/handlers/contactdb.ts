import { Hono } from 'hono'
import {
  getContactdbCustomFieldsHandler,
  postContactdbCustomFieldsHandler,
  getContactdbCustomFieldsCustomFieldIdHandler,
  deleteContactdbCustomFieldsCustomFieldIdHandler,
  getContactdbListsHandler,
  postContactdbListsHandler,
  deleteContactdbListsHandler,
  getContactdbListsListIdHandler,
  deleteContactdbListsListIdHandler,
  patchContactdbListsListIdHandler,
  getContactdbListsListIdRecipientsHandler,
  postContactdbListsListIdRecipientsHandler,
  postContactdbListsListIdRecipientsRecipientIdHandler,
  deleteContactdbListsListIdRecipientsRecipientIdHandler,
  getContactdbRecipientsHandler,
  postContactdbRecipientsHandler,
  deleteContactdbRecipientsHandler,
  patchContactdbRecipientsHandler,
  getContactdbRecipientsBillableCountHandler,
  getContactdbRecipientsCountHandler,
  getContactdbRecipientsSearchHandler,
  postContactdbRecipientsSearchHandler,
  getContactdbRecipientsRecipientIdHandler,
  deleteContactdbRecipientsRecipientIdHandler,
  getContactdbRecipientsRecipientIdListsHandler,
  getContactdbReservedFieldsHandler,
  getContactdbSegmentsHandler,
  postContactdbSegmentsHandler,
  getContactdbSegmentsSegmentIdHandler,
  deleteContactdbSegmentsSegmentIdHandler,
  patchContactdbSegmentsSegmentIdHandler,
  getContactdbSegmentsSegmentIdRecipientsHandler,
  getContactdbStatusHandler,
} from '../routes'

export const contactdbHandler = new Hono()
  .get(
    '/contactdb/custom_fields',
    getContactdbCustomFieldsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contactdb/custom_fields',
    postContactdbCustomFieldsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contactdb/custom_fields/:custom_field_id',
    getContactdbCustomFieldsCustomFieldIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contactdb/custom_fields/:custom_field_id',
    deleteContactdbCustomFieldsCustomFieldIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contactdb/lists',
    getContactdbListsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contactdb/lists',
    postContactdbListsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contactdb/lists',
    deleteContactdbListsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contactdb/lists/:list_id',
    getContactdbListsListIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contactdb/lists/:list_id',
    deleteContactdbListsListIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/contactdb/lists/:list_id',
    patchContactdbListsListIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contactdb/lists/:list_id/recipients',
    getContactdbListsListIdRecipientsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contactdb/lists/:list_id/recipients',
    postContactdbListsListIdRecipientsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contactdb/lists/:list_id/recipients/:recipient_id',
    postContactdbListsListIdRecipientsRecipientIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contactdb/lists/:list_id/recipients/:recipient_id',
    deleteContactdbListsListIdRecipientsRecipientIdHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/contactdb/recipients',
    getContactdbRecipientsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contactdb/recipients',
    postContactdbRecipientsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contactdb/recipients',
    deleteContactdbRecipientsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/contactdb/recipients',
    patchContactdbRecipientsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contactdb/recipients/billable_count',
    getContactdbRecipientsBillableCountHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contactdb/recipients/count',
    getContactdbRecipientsCountHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contactdb/recipients/search',
    getContactdbRecipientsSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contactdb/recipients/search',
    postContactdbRecipientsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contactdb/recipients/:recipient_id',
    getContactdbRecipientsRecipientIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contactdb/recipients/:recipient_id',
    deleteContactdbRecipientsRecipientIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contactdb/recipients/:recipient_id/lists',
    getContactdbRecipientsRecipientIdListsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contactdb/reserved_fields',
    getContactdbReservedFieldsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contactdb/segments',
    getContactdbSegmentsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contactdb/segments',
    postContactdbSegmentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contactdb/segments/:segment_id',
    getContactdbSegmentsSegmentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/contactdb/segments/:segment_id',
    deleteContactdbSegmentsSegmentIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/contactdb/segments/:segment_id',
    patchContactdbSegmentsSegmentIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contactdb/segments/:segment_id/recipients',
    getContactdbSegmentsSegmentIdRecipientsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contactdb/status',
    getContactdbStatusHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
