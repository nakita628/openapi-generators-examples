import { Elysia } from 'elysia'
import { xAmzTargetLogs20140328Associatekmskey } from './modules/xAmzTargetLogs20140328Associatekmskey'
import { xAmzTargetLogs20140328Cancelexporttask } from './modules/xAmzTargetLogs20140328Cancelexporttask'
import { xAmzTargetLogs20140328Createexporttask } from './modules/xAmzTargetLogs20140328Createexporttask'
import { xAmzTargetLogs20140328Createloggroup } from './modules/xAmzTargetLogs20140328Createloggroup'
import { xAmzTargetLogs20140328Createlogstream } from './modules/xAmzTargetLogs20140328Createlogstream'
import { xAmzTargetLogs20140328Deleteaccountpolicy } from './modules/xAmzTargetLogs20140328Deleteaccountpolicy'
import { xAmzTargetLogs20140328Deletedataprotectionpolicy } from './modules/xAmzTargetLogs20140328Deletedataprotectionpolicy'
import { xAmzTargetLogs20140328Deletedestination } from './modules/xAmzTargetLogs20140328Deletedestination'
import { xAmzTargetLogs20140328Deleteloggroup } from './modules/xAmzTargetLogs20140328Deleteloggroup'
import { xAmzTargetLogs20140328Deletelogstream } from './modules/xAmzTargetLogs20140328Deletelogstream'
import { xAmzTargetLogs20140328Deletemetricfilter } from './modules/xAmzTargetLogs20140328Deletemetricfilter'
import { xAmzTargetLogs20140328Deletequerydefinition } from './modules/xAmzTargetLogs20140328Deletequerydefinition'
import { xAmzTargetLogs20140328Deleteresourcepolicy } from './modules/xAmzTargetLogs20140328Deleteresourcepolicy'
import { xAmzTargetLogs20140328Deleteretentionpolicy } from './modules/xAmzTargetLogs20140328Deleteretentionpolicy'
import { xAmzTargetLogs20140328Deletesubscriptionfilter } from './modules/xAmzTargetLogs20140328Deletesubscriptionfilter'
import { xAmzTargetLogs20140328Describeaccountpolicies } from './modules/xAmzTargetLogs20140328Describeaccountpolicies'
import { xAmzTargetLogs20140328Describedestinations } from './modules/xAmzTargetLogs20140328Describedestinations'
import { xAmzTargetLogs20140328Describeexporttasks } from './modules/xAmzTargetLogs20140328Describeexporttasks'
import { xAmzTargetLogs20140328Describeloggroups } from './modules/xAmzTargetLogs20140328Describeloggroups'
import { xAmzTargetLogs20140328Describelogstreams } from './modules/xAmzTargetLogs20140328Describelogstreams'
import { xAmzTargetLogs20140328Describemetricfilters } from './modules/xAmzTargetLogs20140328Describemetricfilters'
import { xAmzTargetLogs20140328Describequeries } from './modules/xAmzTargetLogs20140328Describequeries'
import { xAmzTargetLogs20140328Describequerydefinitions } from './modules/xAmzTargetLogs20140328Describequerydefinitions'
import { xAmzTargetLogs20140328Describeresourcepolicies } from './modules/xAmzTargetLogs20140328Describeresourcepolicies'
import { xAmzTargetLogs20140328Describesubscriptionfilters } from './modules/xAmzTargetLogs20140328Describesubscriptionfilters'
import { xAmzTargetLogs20140328Disassociatekmskey } from './modules/xAmzTargetLogs20140328Disassociatekmskey'
import { xAmzTargetLogs20140328Filterlogevents } from './modules/xAmzTargetLogs20140328Filterlogevents'
import { xAmzTargetLogs20140328Getdataprotectionpolicy } from './modules/xAmzTargetLogs20140328Getdataprotectionpolicy'
import { xAmzTargetLogs20140328Getlogevents } from './modules/xAmzTargetLogs20140328Getlogevents'
import { xAmzTargetLogs20140328Getloggroupfields } from './modules/xAmzTargetLogs20140328Getloggroupfields'
import { xAmzTargetLogs20140328Getlogrecord } from './modules/xAmzTargetLogs20140328Getlogrecord'
import { xAmzTargetLogs20140328Getqueryresults } from './modules/xAmzTargetLogs20140328Getqueryresults'
import { xAmzTargetLogs20140328Listtagsforresource } from './modules/xAmzTargetLogs20140328Listtagsforresource'
import { xAmzTargetLogs20140328Listtagsloggroup } from './modules/xAmzTargetLogs20140328Listtagsloggroup'
import { xAmzTargetLogs20140328Putaccountpolicy } from './modules/xAmzTargetLogs20140328Putaccountpolicy'
import { xAmzTargetLogs20140328Putdataprotectionpolicy } from './modules/xAmzTargetLogs20140328Putdataprotectionpolicy'
import { xAmzTargetLogs20140328Putdestination } from './modules/xAmzTargetLogs20140328Putdestination'
import { xAmzTargetLogs20140328Putdestinationpolicy } from './modules/xAmzTargetLogs20140328Putdestinationpolicy'
import { xAmzTargetLogs20140328Putlogevents } from './modules/xAmzTargetLogs20140328Putlogevents'
import { xAmzTargetLogs20140328Putmetricfilter } from './modules/xAmzTargetLogs20140328Putmetricfilter'
import { xAmzTargetLogs20140328Putquerydefinition } from './modules/xAmzTargetLogs20140328Putquerydefinition'
import { xAmzTargetLogs20140328Putresourcepolicy } from './modules/xAmzTargetLogs20140328Putresourcepolicy'
import { xAmzTargetLogs20140328Putretentionpolicy } from './modules/xAmzTargetLogs20140328Putretentionpolicy'
import { xAmzTargetLogs20140328Putsubscriptionfilter } from './modules/xAmzTargetLogs20140328Putsubscriptionfilter'
import { xAmzTargetLogs20140328Startquery } from './modules/xAmzTargetLogs20140328Startquery'
import { xAmzTargetLogs20140328Stopquery } from './modules/xAmzTargetLogs20140328Stopquery'
import { xAmzTargetLogs20140328Tagloggroup } from './modules/xAmzTargetLogs20140328Tagloggroup'
import { xAmzTargetLogs20140328Tagresource } from './modules/xAmzTargetLogs20140328Tagresource'
import { xAmzTargetLogs20140328Testmetricfilter } from './modules/xAmzTargetLogs20140328Testmetricfilter'
import { xAmzTargetLogs20140328Untagloggroup } from './modules/xAmzTargetLogs20140328Untagloggroup'
import { xAmzTargetLogs20140328Untagresource } from './modules/xAmzTargetLogs20140328Untagresource'

export const app = new Elysia()
  .use(xAmzTargetLogs20140328Associatekmskey)
  .use(xAmzTargetLogs20140328Cancelexporttask)
  .use(xAmzTargetLogs20140328Createexporttask)
  .use(xAmzTargetLogs20140328Createloggroup)
  .use(xAmzTargetLogs20140328Createlogstream)
  .use(xAmzTargetLogs20140328Deleteaccountpolicy)
  .use(xAmzTargetLogs20140328Deletedataprotectionpolicy)
  .use(xAmzTargetLogs20140328Deletedestination)
  .use(xAmzTargetLogs20140328Deleteloggroup)
  .use(xAmzTargetLogs20140328Deletelogstream)
  .use(xAmzTargetLogs20140328Deletemetricfilter)
  .use(xAmzTargetLogs20140328Deletequerydefinition)
  .use(xAmzTargetLogs20140328Deleteresourcepolicy)
  .use(xAmzTargetLogs20140328Deleteretentionpolicy)
  .use(xAmzTargetLogs20140328Deletesubscriptionfilter)
  .use(xAmzTargetLogs20140328Describeaccountpolicies)
  .use(xAmzTargetLogs20140328Describedestinations)
  .use(xAmzTargetLogs20140328Describeexporttasks)
  .use(xAmzTargetLogs20140328Describeloggroups)
  .use(xAmzTargetLogs20140328Describelogstreams)
  .use(xAmzTargetLogs20140328Describemetricfilters)
  .use(xAmzTargetLogs20140328Describequeries)
  .use(xAmzTargetLogs20140328Describequerydefinitions)
  .use(xAmzTargetLogs20140328Describeresourcepolicies)
  .use(xAmzTargetLogs20140328Describesubscriptionfilters)
  .use(xAmzTargetLogs20140328Disassociatekmskey)
  .use(xAmzTargetLogs20140328Filterlogevents)
  .use(xAmzTargetLogs20140328Getdataprotectionpolicy)
  .use(xAmzTargetLogs20140328Getlogevents)
  .use(xAmzTargetLogs20140328Getloggroupfields)
  .use(xAmzTargetLogs20140328Getlogrecord)
  .use(xAmzTargetLogs20140328Getqueryresults)
  .use(xAmzTargetLogs20140328Listtagsforresource)
  .use(xAmzTargetLogs20140328Listtagsloggroup)
  .use(xAmzTargetLogs20140328Putaccountpolicy)
  .use(xAmzTargetLogs20140328Putdataprotectionpolicy)
  .use(xAmzTargetLogs20140328Putdestination)
  .use(xAmzTargetLogs20140328Putdestinationpolicy)
  .use(xAmzTargetLogs20140328Putlogevents)
  .use(xAmzTargetLogs20140328Putmetricfilter)
  .use(xAmzTargetLogs20140328Putquerydefinition)
  .use(xAmzTargetLogs20140328Putresourcepolicy)
  .use(xAmzTargetLogs20140328Putretentionpolicy)
  .use(xAmzTargetLogs20140328Putsubscriptionfilter)
  .use(xAmzTargetLogs20140328Startquery)
  .use(xAmzTargetLogs20140328Stopquery)
  .use(xAmzTargetLogs20140328Tagloggroup)
  .use(xAmzTargetLogs20140328Tagresource)
  .use(xAmzTargetLogs20140328Testmetricfilter)
  .use(xAmzTargetLogs20140328Untagloggroup)
  .use(xAmzTargetLogs20140328Untagresource)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
