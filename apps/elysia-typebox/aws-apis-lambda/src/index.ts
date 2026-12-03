import { Elysia } from 'elysia'
import { _20181031 } from './modules/20181031'
import { _20150331 } from './modules/20150331'
import { _20200422 } from './modules/20200422'
import { _20211031 } from './modules/20211031'
import { _20200630 } from './modules/20200630'
import { _20171031 } from './modules/20171031'
import { _20190925 } from './modules/20190925'
import { _20190930 } from './modules/20190930'
import { _20160819 } from './modules/20160819'
import { _20210720 } from './modules/20210720'
import { _20141113 } from './modules/20141113'
import { _20211115 } from './modules/20211115'
import { _20170331 } from './modules/20170331'

export const app = new Elysia()
  .use(_20181031)
  .use(_20150331)
  .use(_20200422)
  .use(_20211031)
  .use(_20200630)
  .use(_20171031)
  .use(_20190925)
  .use(_20190930)
  .use(_20160819)
  .use(_20210720)
  .use(_20141113)
  .use(_20211115)
  .use(_20170331)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
