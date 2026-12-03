import { Hono } from 'hono'
import {
  postLabelsHandler,
  getLabelsIdLabelHandler,
  putLabelsIdLabelHandler,
  deleteLabelsIdLabelHandler,
  getLabelsIdLabelBoardHandler,
  getLabelsIdLabelBoardFieldHandler,
  putLabelsIdLabelColorHandler,
  putLabelsIdLabelNameHandler,
} from '../routes'

export const labelsHandler = new Hono()
  .post(
    '/labels',
    postLabelsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/labels/:idLabel',
    getLabelsIdLabelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/labels/:idLabel',
    putLabelsIdLabelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/labels/:idLabel',
    deleteLabelsIdLabelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/labels/:idLabel/board',
    getLabelsIdLabelBoardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/labels/:idLabel/board/:field',
    getLabelsIdLabelBoardFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/labels/:idLabel/color',
    putLabelsIdLabelColorHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/labels/:idLabel/name',
    putLabelsIdLabelNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
