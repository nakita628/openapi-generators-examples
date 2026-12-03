import { Elysia } from 'elysia'
import { xAmzTargetTranscribeCreatecallanalyticscategory } from './modules/xAmzTargetTranscribeCreatecallanalyticscategory'
import { xAmzTargetTranscribeCreatelanguagemodel } from './modules/xAmzTargetTranscribeCreatelanguagemodel'
import { xAmzTargetTranscribeCreatemedicalvocabulary } from './modules/xAmzTargetTranscribeCreatemedicalvocabulary'
import { xAmzTargetTranscribeCreatevocabulary } from './modules/xAmzTargetTranscribeCreatevocabulary'
import { xAmzTargetTranscribeCreatevocabularyfilter } from './modules/xAmzTargetTranscribeCreatevocabularyfilter'
import { xAmzTargetTranscribeDeletecallanalyticscategory } from './modules/xAmzTargetTranscribeDeletecallanalyticscategory'
import { xAmzTargetTranscribeDeletecallanalyticsjob } from './modules/xAmzTargetTranscribeDeletecallanalyticsjob'
import { xAmzTargetTranscribeDeletelanguagemodel } from './modules/xAmzTargetTranscribeDeletelanguagemodel'
import { xAmzTargetTranscribeDeletemedicaltranscriptionjob } from './modules/xAmzTargetTranscribeDeletemedicaltranscriptionjob'
import { xAmzTargetTranscribeDeletemedicalvocabulary } from './modules/xAmzTargetTranscribeDeletemedicalvocabulary'
import { xAmzTargetTranscribeDeletetranscriptionjob } from './modules/xAmzTargetTranscribeDeletetranscriptionjob'
import { xAmzTargetTranscribeDeletevocabulary } from './modules/xAmzTargetTranscribeDeletevocabulary'
import { xAmzTargetTranscribeDeletevocabularyfilter } from './modules/xAmzTargetTranscribeDeletevocabularyfilter'
import { xAmzTargetTranscribeDescribelanguagemodel } from './modules/xAmzTargetTranscribeDescribelanguagemodel'
import { xAmzTargetTranscribeGetcallanalyticscategory } from './modules/xAmzTargetTranscribeGetcallanalyticscategory'
import { xAmzTargetTranscribeGetcallanalyticsjob } from './modules/xAmzTargetTranscribeGetcallanalyticsjob'
import { xAmzTargetTranscribeGetmedicaltranscriptionjob } from './modules/xAmzTargetTranscribeGetmedicaltranscriptionjob'
import { xAmzTargetTranscribeGetmedicalvocabulary } from './modules/xAmzTargetTranscribeGetmedicalvocabulary'
import { xAmzTargetTranscribeGettranscriptionjob } from './modules/xAmzTargetTranscribeGettranscriptionjob'
import { xAmzTargetTranscribeGetvocabulary } from './modules/xAmzTargetTranscribeGetvocabulary'
import { xAmzTargetTranscribeGetvocabularyfilter } from './modules/xAmzTargetTranscribeGetvocabularyfilter'
import { xAmzTargetTranscribeListcallanalyticscategories } from './modules/xAmzTargetTranscribeListcallanalyticscategories'
import { xAmzTargetTranscribeListcallanalyticsjobs } from './modules/xAmzTargetTranscribeListcallanalyticsjobs'
import { xAmzTargetTranscribeListlanguagemodels } from './modules/xAmzTargetTranscribeListlanguagemodels'
import { xAmzTargetTranscribeListmedicaltranscriptionjobs } from './modules/xAmzTargetTranscribeListmedicaltranscriptionjobs'
import { xAmzTargetTranscribeListmedicalvocabularies } from './modules/xAmzTargetTranscribeListmedicalvocabularies'
import { xAmzTargetTranscribeListtagsforresource } from './modules/xAmzTargetTranscribeListtagsforresource'
import { xAmzTargetTranscribeListtranscriptionjobs } from './modules/xAmzTargetTranscribeListtranscriptionjobs'
import { xAmzTargetTranscribeListvocabularies } from './modules/xAmzTargetTranscribeListvocabularies'
import { xAmzTargetTranscribeListvocabularyfilters } from './modules/xAmzTargetTranscribeListvocabularyfilters'
import { xAmzTargetTranscribeStartcallanalyticsjob } from './modules/xAmzTargetTranscribeStartcallanalyticsjob'
import { xAmzTargetTranscribeStartmedicaltranscriptionjob } from './modules/xAmzTargetTranscribeStartmedicaltranscriptionjob'
import { xAmzTargetTranscribeStarttranscriptionjob } from './modules/xAmzTargetTranscribeStarttranscriptionjob'
import { xAmzTargetTranscribeTagresource } from './modules/xAmzTargetTranscribeTagresource'
import { xAmzTargetTranscribeUntagresource } from './modules/xAmzTargetTranscribeUntagresource'
import { xAmzTargetTranscribeUpdatecallanalyticscategory } from './modules/xAmzTargetTranscribeUpdatecallanalyticscategory'
import { xAmzTargetTranscribeUpdatemedicalvocabulary } from './modules/xAmzTargetTranscribeUpdatemedicalvocabulary'
import { xAmzTargetTranscribeUpdatevocabulary } from './modules/xAmzTargetTranscribeUpdatevocabulary'
import { xAmzTargetTranscribeUpdatevocabularyfilter } from './modules/xAmzTargetTranscribeUpdatevocabularyfilter'

export const app = new Elysia()
  .use(xAmzTargetTranscribeCreatecallanalyticscategory)
  .use(xAmzTargetTranscribeCreatelanguagemodel)
  .use(xAmzTargetTranscribeCreatemedicalvocabulary)
  .use(xAmzTargetTranscribeCreatevocabulary)
  .use(xAmzTargetTranscribeCreatevocabularyfilter)
  .use(xAmzTargetTranscribeDeletecallanalyticscategory)
  .use(xAmzTargetTranscribeDeletecallanalyticsjob)
  .use(xAmzTargetTranscribeDeletelanguagemodel)
  .use(xAmzTargetTranscribeDeletemedicaltranscriptionjob)
  .use(xAmzTargetTranscribeDeletemedicalvocabulary)
  .use(xAmzTargetTranscribeDeletetranscriptionjob)
  .use(xAmzTargetTranscribeDeletevocabulary)
  .use(xAmzTargetTranscribeDeletevocabularyfilter)
  .use(xAmzTargetTranscribeDescribelanguagemodel)
  .use(xAmzTargetTranscribeGetcallanalyticscategory)
  .use(xAmzTargetTranscribeGetcallanalyticsjob)
  .use(xAmzTargetTranscribeGetmedicaltranscriptionjob)
  .use(xAmzTargetTranscribeGetmedicalvocabulary)
  .use(xAmzTargetTranscribeGettranscriptionjob)
  .use(xAmzTargetTranscribeGetvocabulary)
  .use(xAmzTargetTranscribeGetvocabularyfilter)
  .use(xAmzTargetTranscribeListcallanalyticscategories)
  .use(xAmzTargetTranscribeListcallanalyticsjobs)
  .use(xAmzTargetTranscribeListlanguagemodels)
  .use(xAmzTargetTranscribeListmedicaltranscriptionjobs)
  .use(xAmzTargetTranscribeListmedicalvocabularies)
  .use(xAmzTargetTranscribeListtagsforresource)
  .use(xAmzTargetTranscribeListtranscriptionjobs)
  .use(xAmzTargetTranscribeListvocabularies)
  .use(xAmzTargetTranscribeListvocabularyfilters)
  .use(xAmzTargetTranscribeStartcallanalyticsjob)
  .use(xAmzTargetTranscribeStartmedicaltranscriptionjob)
  .use(xAmzTargetTranscribeStarttranscriptionjob)
  .use(xAmzTargetTranscribeTagresource)
  .use(xAmzTargetTranscribeUntagresource)
  .use(xAmzTargetTranscribeUpdatecallanalyticscategory)
  .use(xAmzTargetTranscribeUpdatemedicalvocabulary)
  .use(xAmzTargetTranscribeUpdatevocabulary)
  .use(xAmzTargetTranscribeUpdatevocabularyfilter)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
