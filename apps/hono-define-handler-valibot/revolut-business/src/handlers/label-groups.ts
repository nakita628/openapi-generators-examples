import { Hono } from 'hono'
import {
  getLabelGroupsHandler,
  postLabelGroupsHandler,
  getLabelGroupsGroupIdHandler,
  deleteLabelGroupsGroupIdHandler,
  patchLabelGroupsGroupIdHandler,
  getLabelGroupsGroupIdLabelsHandler,
  postLabelGroupsGroupIdLabelsHandler,
  deleteLabelGroupsGroupIdLabelsLabelIdHandler,
  patchLabelGroupsGroupIdLabelsLabelIdHandler,
} from '../routes'

export const labelGroupsHandler = new Hono()
  .get(
    '/label-groups',
    getLabelGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/label-groups',
    postLabelGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/label-groups/:group_id',
    getLabelGroupsGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/label-groups/:group_id',
    deleteLabelGroupsGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/label-groups/:group_id',
    patchLabelGroupsGroupIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/label-groups/:group_id/labels',
    getLabelGroupsGroupIdLabelsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/label-groups/:group_id/labels',
    postLabelGroupsGroupIdLabelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/label-groups/:group_id/labels/:label_id',
    deleteLabelGroupsGroupIdLabelsLabelIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/label-groups/:group_id/labels/:label_id',
    patchLabelGroupsGroupIdLabelsLabelIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
