import { initTRPC } from '@trpc/server'
import { _20181031Router } from './20181031'
import { _20150331Router } from './20150331'
import { _20200422Router } from './20200422'
import { _20211031Router } from './20211031'
import { _20200630Router } from './20200630'
import { _20171031Router } from './20171031'
import { _20190925Router } from './20190925'
import { _20190930Router } from './20190930'
import { _20160819Router } from './20160819'
import { _20210720Router } from './20210720'
import { _20141113Router } from './20141113'
import { _20211115Router } from './20211115'
import { _20170331Router } from './20170331'

const t = initTRPC.create()

export const appRouter = t.router({
  _20181031: _20181031Router,
  _20150331: _20150331Router,
  _20200422: _20200422Router,
  _20211031: _20211031Router,
  _20200630: _20200630Router,
  _20171031: _20171031Router,
  _20190925: _20190925Router,
  _20190930: _20190930Router,
  _20160819: _20160819Router,
  _20210720: _20210720Router,
  _20141113: _20141113Router,
  _20211115: _20211115Router,
  _20170331: _20170331Router,
})
