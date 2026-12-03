import { Hono } from 'hono'
import {
  _20141113Handler,
  _20150331Handler,
  _20160819Handler,
  _20170331Handler,
  _20171031Handler,
  _20181031Handler,
  _20190925Handler,
  _20190930Handler,
  _20200422Handler,
  _20200630Handler,
  _20210720Handler,
  _20211031Handler,
  _20211115Handler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', _20141113Handler)
  .route('/', _20150331Handler)
  .route('/', _20160819Handler)
  .route('/', _20170331Handler)
  .route('/', _20171031Handler)
  .route('/', _20181031Handler)
  .route('/', _20190925Handler)
  .route('/', _20190930Handler)
  .route('/', _20200422Handler)
  .route('/', _20200630Handler)
  .route('/', _20210720Handler)
  .route('/', _20211031Handler)
  .route('/', _20211115Handler)

export default app
