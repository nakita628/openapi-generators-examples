import { Elysia } from 'elysia'
import { attorney } from './modules/attorney'
import { billingcycleusage } from './modules/billingcycleusage'
import { billingcycles } from './modules/billingcycles'
import { callbacks } from './modules/callbacks'
import { caseModule } from './modules/case'
import { casecountanalyticsbyareaoflaw } from './modules/casecountanalyticsbyareaoflaw'
import { casecountanalyticsbycaseclass } from './modules/casecountanalyticsbycaseclass'
import { casecountanalyticsbycasefileddate } from './modules/casecountanalyticsbycasefileddate'
import { casecountanalyticsbycasetype } from './modules/casecountanalyticsbycasetype'
import { casecountanalyticsbycasetypegroup } from './modules/casecountanalyticsbycasetypegroup'
import { casecountanalyticsbycourt } from './modules/casecountanalyticsbycourt'
import { casecountanalyticsbycourtlocation } from './modules/casecountanalyticsbycourtlocation'
import { casecountanalyticsbycourtsystem } from './modules/casecountanalyticsbycourtsystem'
import { casecountanalyticsbycourttype } from './modules/casecountanalyticsbycourttype'
import { casecountanalyticsbyjurisdictiongeo } from './modules/casecountanalyticsbyjurisdictiongeo'
import { casecountanalyticsbynormattorney } from './modules/casecountanalyticsbynormattorney'
import { casecountanalyticsbynormjudge } from './modules/casecountanalyticsbynormjudge'
import { casecountanalyticsbynormlawfirm } from './modules/casecountanalyticsbynormlawfirm'
import { casecountanalyticsbynormparty } from './modules/casecountanalyticsbynormparty'
import { casecountanalyticsbypartyrole } from './modules/casecountanalyticsbypartyrole'
import { casecountanalyticsbypartyrolegroup } from './modules/casecountanalyticsbypartyrolegroup'
import { casedocument } from './modules/casedocument'
import { casedocumentdownload } from './modules/casedocumentdownload'
import { casedocumentorder } from './modules/casedocumentorder'
import { caseexport } from './modules/caseexport'
import { casesearch } from './modules/casesearch'
import { casetrack } from './modules/casetrack'
import { casetracks } from './modules/casetracks'
import { caseupdate } from './modules/caseupdate'
import { caseupdates } from './modules/caseupdates'
import { courtcoverage } from './modules/courtcoverage'
import { dailyusage } from './modules/dailyusage'
import { generatenewtoken } from './modules/generatenewtoken'
import { invalidatealltokens } from './modules/invalidatealltokens'
import { invalidatetoken } from './modules/invalidatetoken'
import { judge } from './modules/judge'
import { listalltokenids } from './modules/listalltokenids'
import { masterdata } from './modules/masterdata'
import { normattorney } from './modules/normattorney'
import { normattorneysearch } from './modules/normattorneysearch'
import { normjudge } from './modules/normjudge'
import { normjudgesearch } from './modules/normjudgesearch'
import { normlawfirm } from './modules/normlawfirm'
import { normlawfirmsearch } from './modules/normlawfirmsearch'
import { normparty } from './modules/normparty'
import { normpartysearch } from './modules/normpartysearch'
import { pacer } from './modules/pacer'
import { pacercaselocator } from './modules/pacercaselocator'
import { pacercredential } from './modules/pacercredential'
import { party } from './modules/party'

export const app = new Elysia()
  .use(attorney)
  .use(billingcycleusage)
  .use(billingcycles)
  .use(callbacks)
  .use(caseModule)
  .use(casecountanalyticsbyareaoflaw)
  .use(casecountanalyticsbycaseclass)
  .use(casecountanalyticsbycasefileddate)
  .use(casecountanalyticsbycasetype)
  .use(casecountanalyticsbycasetypegroup)
  .use(casecountanalyticsbycourt)
  .use(casecountanalyticsbycourtlocation)
  .use(casecountanalyticsbycourtsystem)
  .use(casecountanalyticsbycourttype)
  .use(casecountanalyticsbyjurisdictiongeo)
  .use(casecountanalyticsbynormattorney)
  .use(casecountanalyticsbynormjudge)
  .use(casecountanalyticsbynormlawfirm)
  .use(casecountanalyticsbynormparty)
  .use(casecountanalyticsbypartyrole)
  .use(casecountanalyticsbypartyrolegroup)
  .use(casedocument)
  .use(casedocumentdownload)
  .use(casedocumentorder)
  .use(caseexport)
  .use(casesearch)
  .use(casetrack)
  .use(casetracks)
  .use(caseupdate)
  .use(caseupdates)
  .use(courtcoverage)
  .use(dailyusage)
  .use(generatenewtoken)
  .use(invalidatealltokens)
  .use(invalidatetoken)
  .use(judge)
  .use(listalltokenids)
  .use(masterdata)
  .use(normattorney)
  .use(normattorneysearch)
  .use(normjudge)
  .use(normjudgesearch)
  .use(normlawfirm)
  .use(normlawfirmsearch)
  .use(normparty)
  .use(normpartysearch)
  .use(pacer)
  .use(pacercaselocator)
  .use(pacercredential)
  .use(party)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
