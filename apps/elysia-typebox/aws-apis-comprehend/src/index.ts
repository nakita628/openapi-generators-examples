import { Elysia } from 'elysia'
import { xAmzTargetComprehend20171127Batchdetectdominantlanguage } from './modules/xAmzTargetComprehend20171127Batchdetectdominantlanguage'
import { xAmzTargetComprehend20171127Batchdetectentities } from './modules/xAmzTargetComprehend20171127Batchdetectentities'
import { xAmzTargetComprehend20171127Batchdetectkeyphrases } from './modules/xAmzTargetComprehend20171127Batchdetectkeyphrases'
import { xAmzTargetComprehend20171127Batchdetectsentiment } from './modules/xAmzTargetComprehend20171127Batchdetectsentiment'
import { xAmzTargetComprehend20171127Batchdetectsyntax } from './modules/xAmzTargetComprehend20171127Batchdetectsyntax'
import { xAmzTargetComprehend20171127Batchdetecttargetedsentiment } from './modules/xAmzTargetComprehend20171127Batchdetecttargetedsentiment'
import { xAmzTargetComprehend20171127Classifydocument } from './modules/xAmzTargetComprehend20171127Classifydocument'
import { xAmzTargetComprehend20171127Containspiientities } from './modules/xAmzTargetComprehend20171127Containspiientities'
import { xAmzTargetComprehend20171127Createdataset } from './modules/xAmzTargetComprehend20171127Createdataset'
import { xAmzTargetComprehend20171127Createdocumentclassifier } from './modules/xAmzTargetComprehend20171127Createdocumentclassifier'
import { xAmzTargetComprehend20171127Createendpoint } from './modules/xAmzTargetComprehend20171127Createendpoint'
import { xAmzTargetComprehend20171127Createentityrecognizer } from './modules/xAmzTargetComprehend20171127Createentityrecognizer'
import { xAmzTargetComprehend20171127Createflywheel } from './modules/xAmzTargetComprehend20171127Createflywheel'
import { xAmzTargetComprehend20171127Deletedocumentclassifier } from './modules/xAmzTargetComprehend20171127Deletedocumentclassifier'
import { xAmzTargetComprehend20171127Deleteendpoint } from './modules/xAmzTargetComprehend20171127Deleteendpoint'
import { xAmzTargetComprehend20171127Deleteentityrecognizer } from './modules/xAmzTargetComprehend20171127Deleteentityrecognizer'
import { xAmzTargetComprehend20171127Deleteflywheel } from './modules/xAmzTargetComprehend20171127Deleteflywheel'
import { xAmzTargetComprehend20171127Deleteresourcepolicy } from './modules/xAmzTargetComprehend20171127Deleteresourcepolicy'
import { xAmzTargetComprehend20171127Describedataset } from './modules/xAmzTargetComprehend20171127Describedataset'
import { xAmzTargetComprehend20171127Describedocumentclassificationjob } from './modules/xAmzTargetComprehend20171127Describedocumentclassificationjob'
import { xAmzTargetComprehend20171127Describedocumentclassifier } from './modules/xAmzTargetComprehend20171127Describedocumentclassifier'
import { xAmzTargetComprehend20171127Describedominantlanguagedetectionjob } from './modules/xAmzTargetComprehend20171127Describedominantlanguagedetectionjob'
import { xAmzTargetComprehend20171127Describeendpoint } from './modules/xAmzTargetComprehend20171127Describeendpoint'
import { xAmzTargetComprehend20171127Describeentitiesdetectionjob } from './modules/xAmzTargetComprehend20171127Describeentitiesdetectionjob'
import { xAmzTargetComprehend20171127Describeentityrecognizer } from './modules/xAmzTargetComprehend20171127Describeentityrecognizer'
import { xAmzTargetComprehend20171127Describeeventsdetectionjob } from './modules/xAmzTargetComprehend20171127Describeeventsdetectionjob'
import { xAmzTargetComprehend20171127Describeflywheel } from './modules/xAmzTargetComprehend20171127Describeflywheel'
import { xAmzTargetComprehend20171127Describeflywheeliteration } from './modules/xAmzTargetComprehend20171127Describeflywheeliteration'
import { xAmzTargetComprehend20171127Describekeyphrasesdetectionjob } from './modules/xAmzTargetComprehend20171127Describekeyphrasesdetectionjob'
import { xAmzTargetComprehend20171127Describepiientitiesdetectionjob } from './modules/xAmzTargetComprehend20171127Describepiientitiesdetectionjob'
import { xAmzTargetComprehend20171127Describeresourcepolicy } from './modules/xAmzTargetComprehend20171127Describeresourcepolicy'
import { xAmzTargetComprehend20171127Describesentimentdetectionjob } from './modules/xAmzTargetComprehend20171127Describesentimentdetectionjob'
import { xAmzTargetComprehend20171127Describetargetedsentimentdetectionjob } from './modules/xAmzTargetComprehend20171127Describetargetedsentimentdetectionjob'
import { xAmzTargetComprehend20171127Describetopicsdetectionjob } from './modules/xAmzTargetComprehend20171127Describetopicsdetectionjob'
import { xAmzTargetComprehend20171127Detectdominantlanguage } from './modules/xAmzTargetComprehend20171127Detectdominantlanguage'
import { xAmzTargetComprehend20171127Detectentities } from './modules/xAmzTargetComprehend20171127Detectentities'
import { xAmzTargetComprehend20171127Detectkeyphrases } from './modules/xAmzTargetComprehend20171127Detectkeyphrases'
import { xAmzTargetComprehend20171127Detectpiientities } from './modules/xAmzTargetComprehend20171127Detectpiientities'
import { xAmzTargetComprehend20171127Detectsentiment } from './modules/xAmzTargetComprehend20171127Detectsentiment'
import { xAmzTargetComprehend20171127Detectsyntax } from './modules/xAmzTargetComprehend20171127Detectsyntax'
import { xAmzTargetComprehend20171127Detecttargetedsentiment } from './modules/xAmzTargetComprehend20171127Detecttargetedsentiment'
import { xAmzTargetComprehend20171127Importmodel } from './modules/xAmzTargetComprehend20171127Importmodel'
import { xAmzTargetComprehend20171127Listdatasets } from './modules/xAmzTargetComprehend20171127Listdatasets'
import { xAmzTargetComprehend20171127Listdocumentclassificationjobs } from './modules/xAmzTargetComprehend20171127Listdocumentclassificationjobs'
import { xAmzTargetComprehend20171127Listdocumentclassifiersummaries } from './modules/xAmzTargetComprehend20171127Listdocumentclassifiersummaries'
import { xAmzTargetComprehend20171127Listdocumentclassifiers } from './modules/xAmzTargetComprehend20171127Listdocumentclassifiers'
import { xAmzTargetComprehend20171127Listdominantlanguagedetectionjobs } from './modules/xAmzTargetComprehend20171127Listdominantlanguagedetectionjobs'
import { xAmzTargetComprehend20171127Listendpoints } from './modules/xAmzTargetComprehend20171127Listendpoints'
import { xAmzTargetComprehend20171127Listentitiesdetectionjobs } from './modules/xAmzTargetComprehend20171127Listentitiesdetectionjobs'
import { xAmzTargetComprehend20171127Listentityrecognizersummaries } from './modules/xAmzTargetComprehend20171127Listentityrecognizersummaries'
import { xAmzTargetComprehend20171127Listentityrecognizers } from './modules/xAmzTargetComprehend20171127Listentityrecognizers'
import { xAmzTargetComprehend20171127Listeventsdetectionjobs } from './modules/xAmzTargetComprehend20171127Listeventsdetectionjobs'
import { xAmzTargetComprehend20171127Listflywheeliterationhistory } from './modules/xAmzTargetComprehend20171127Listflywheeliterationhistory'
import { xAmzTargetComprehend20171127Listflywheels } from './modules/xAmzTargetComprehend20171127Listflywheels'
import { xAmzTargetComprehend20171127Listkeyphrasesdetectionjobs } from './modules/xAmzTargetComprehend20171127Listkeyphrasesdetectionjobs'
import { xAmzTargetComprehend20171127Listpiientitiesdetectionjobs } from './modules/xAmzTargetComprehend20171127Listpiientitiesdetectionjobs'
import { xAmzTargetComprehend20171127Listsentimentdetectionjobs } from './modules/xAmzTargetComprehend20171127Listsentimentdetectionjobs'
import { xAmzTargetComprehend20171127Listtagsforresource } from './modules/xAmzTargetComprehend20171127Listtagsforresource'
import { xAmzTargetComprehend20171127Listtargetedsentimentdetectionjobs } from './modules/xAmzTargetComprehend20171127Listtargetedsentimentdetectionjobs'
import { xAmzTargetComprehend20171127Listtopicsdetectionjobs } from './modules/xAmzTargetComprehend20171127Listtopicsdetectionjobs'
import { xAmzTargetComprehend20171127Putresourcepolicy } from './modules/xAmzTargetComprehend20171127Putresourcepolicy'
import { xAmzTargetComprehend20171127Startdocumentclassificationjob } from './modules/xAmzTargetComprehend20171127Startdocumentclassificationjob'
import { xAmzTargetComprehend20171127Startdominantlanguagedetectionjob } from './modules/xAmzTargetComprehend20171127Startdominantlanguagedetectionjob'
import { xAmzTargetComprehend20171127Startentitiesdetectionjob } from './modules/xAmzTargetComprehend20171127Startentitiesdetectionjob'
import { xAmzTargetComprehend20171127Starteventsdetectionjob } from './modules/xAmzTargetComprehend20171127Starteventsdetectionjob'
import { xAmzTargetComprehend20171127Startflywheeliteration } from './modules/xAmzTargetComprehend20171127Startflywheeliteration'
import { xAmzTargetComprehend20171127Startkeyphrasesdetectionjob } from './modules/xAmzTargetComprehend20171127Startkeyphrasesdetectionjob'
import { xAmzTargetComprehend20171127Startpiientitiesdetectionjob } from './modules/xAmzTargetComprehend20171127Startpiientitiesdetectionjob'
import { xAmzTargetComprehend20171127Startsentimentdetectionjob } from './modules/xAmzTargetComprehend20171127Startsentimentdetectionjob'
import { xAmzTargetComprehend20171127Starttargetedsentimentdetectionjob } from './modules/xAmzTargetComprehend20171127Starttargetedsentimentdetectionjob'
import { xAmzTargetComprehend20171127Starttopicsdetectionjob } from './modules/xAmzTargetComprehend20171127Starttopicsdetectionjob'
import { xAmzTargetComprehend20171127Stopdominantlanguagedetectionjob } from './modules/xAmzTargetComprehend20171127Stopdominantlanguagedetectionjob'
import { xAmzTargetComprehend20171127Stopentitiesdetectionjob } from './modules/xAmzTargetComprehend20171127Stopentitiesdetectionjob'
import { xAmzTargetComprehend20171127Stopeventsdetectionjob } from './modules/xAmzTargetComprehend20171127Stopeventsdetectionjob'
import { xAmzTargetComprehend20171127Stopkeyphrasesdetectionjob } from './modules/xAmzTargetComprehend20171127Stopkeyphrasesdetectionjob'
import { xAmzTargetComprehend20171127Stoppiientitiesdetectionjob } from './modules/xAmzTargetComprehend20171127Stoppiientitiesdetectionjob'
import { xAmzTargetComprehend20171127Stopsentimentdetectionjob } from './modules/xAmzTargetComprehend20171127Stopsentimentdetectionjob'
import { xAmzTargetComprehend20171127Stoptargetedsentimentdetectionjob } from './modules/xAmzTargetComprehend20171127Stoptargetedsentimentdetectionjob'
import { xAmzTargetComprehend20171127Stoptrainingdocumentclassifier } from './modules/xAmzTargetComprehend20171127Stoptrainingdocumentclassifier'
import { xAmzTargetComprehend20171127Stoptrainingentityrecognizer } from './modules/xAmzTargetComprehend20171127Stoptrainingentityrecognizer'
import { xAmzTargetComprehend20171127Tagresource } from './modules/xAmzTargetComprehend20171127Tagresource'
import { xAmzTargetComprehend20171127Untagresource } from './modules/xAmzTargetComprehend20171127Untagresource'
import { xAmzTargetComprehend20171127Updateendpoint } from './modules/xAmzTargetComprehend20171127Updateendpoint'
import { xAmzTargetComprehend20171127Updateflywheel } from './modules/xAmzTargetComprehend20171127Updateflywheel'

export const app = new Elysia()
  .use(xAmzTargetComprehend20171127Batchdetectdominantlanguage)
  .use(xAmzTargetComprehend20171127Batchdetectentities)
  .use(xAmzTargetComprehend20171127Batchdetectkeyphrases)
  .use(xAmzTargetComprehend20171127Batchdetectsentiment)
  .use(xAmzTargetComprehend20171127Batchdetectsyntax)
  .use(xAmzTargetComprehend20171127Batchdetecttargetedsentiment)
  .use(xAmzTargetComprehend20171127Classifydocument)
  .use(xAmzTargetComprehend20171127Containspiientities)
  .use(xAmzTargetComprehend20171127Createdataset)
  .use(xAmzTargetComprehend20171127Createdocumentclassifier)
  .use(xAmzTargetComprehend20171127Createendpoint)
  .use(xAmzTargetComprehend20171127Createentityrecognizer)
  .use(xAmzTargetComprehend20171127Createflywheel)
  .use(xAmzTargetComprehend20171127Deletedocumentclassifier)
  .use(xAmzTargetComprehend20171127Deleteendpoint)
  .use(xAmzTargetComprehend20171127Deleteentityrecognizer)
  .use(xAmzTargetComprehend20171127Deleteflywheel)
  .use(xAmzTargetComprehend20171127Deleteresourcepolicy)
  .use(xAmzTargetComprehend20171127Describedataset)
  .use(xAmzTargetComprehend20171127Describedocumentclassificationjob)
  .use(xAmzTargetComprehend20171127Describedocumentclassifier)
  .use(xAmzTargetComprehend20171127Describedominantlanguagedetectionjob)
  .use(xAmzTargetComprehend20171127Describeendpoint)
  .use(xAmzTargetComprehend20171127Describeentitiesdetectionjob)
  .use(xAmzTargetComprehend20171127Describeentityrecognizer)
  .use(xAmzTargetComprehend20171127Describeeventsdetectionjob)
  .use(xAmzTargetComprehend20171127Describeflywheel)
  .use(xAmzTargetComprehend20171127Describeflywheeliteration)
  .use(xAmzTargetComprehend20171127Describekeyphrasesdetectionjob)
  .use(xAmzTargetComprehend20171127Describepiientitiesdetectionjob)
  .use(xAmzTargetComprehend20171127Describeresourcepolicy)
  .use(xAmzTargetComprehend20171127Describesentimentdetectionjob)
  .use(xAmzTargetComprehend20171127Describetargetedsentimentdetectionjob)
  .use(xAmzTargetComprehend20171127Describetopicsdetectionjob)
  .use(xAmzTargetComprehend20171127Detectdominantlanguage)
  .use(xAmzTargetComprehend20171127Detectentities)
  .use(xAmzTargetComprehend20171127Detectkeyphrases)
  .use(xAmzTargetComprehend20171127Detectpiientities)
  .use(xAmzTargetComprehend20171127Detectsentiment)
  .use(xAmzTargetComprehend20171127Detectsyntax)
  .use(xAmzTargetComprehend20171127Detecttargetedsentiment)
  .use(xAmzTargetComprehend20171127Importmodel)
  .use(xAmzTargetComprehend20171127Listdatasets)
  .use(xAmzTargetComprehend20171127Listdocumentclassificationjobs)
  .use(xAmzTargetComprehend20171127Listdocumentclassifiersummaries)
  .use(xAmzTargetComprehend20171127Listdocumentclassifiers)
  .use(xAmzTargetComprehend20171127Listdominantlanguagedetectionjobs)
  .use(xAmzTargetComprehend20171127Listendpoints)
  .use(xAmzTargetComprehend20171127Listentitiesdetectionjobs)
  .use(xAmzTargetComprehend20171127Listentityrecognizersummaries)
  .use(xAmzTargetComprehend20171127Listentityrecognizers)
  .use(xAmzTargetComprehend20171127Listeventsdetectionjobs)
  .use(xAmzTargetComprehend20171127Listflywheeliterationhistory)
  .use(xAmzTargetComprehend20171127Listflywheels)
  .use(xAmzTargetComprehend20171127Listkeyphrasesdetectionjobs)
  .use(xAmzTargetComprehend20171127Listpiientitiesdetectionjobs)
  .use(xAmzTargetComprehend20171127Listsentimentdetectionjobs)
  .use(xAmzTargetComprehend20171127Listtagsforresource)
  .use(xAmzTargetComprehend20171127Listtargetedsentimentdetectionjobs)
  .use(xAmzTargetComprehend20171127Listtopicsdetectionjobs)
  .use(xAmzTargetComprehend20171127Putresourcepolicy)
  .use(xAmzTargetComprehend20171127Startdocumentclassificationjob)
  .use(xAmzTargetComprehend20171127Startdominantlanguagedetectionjob)
  .use(xAmzTargetComprehend20171127Startentitiesdetectionjob)
  .use(xAmzTargetComprehend20171127Starteventsdetectionjob)
  .use(xAmzTargetComprehend20171127Startflywheeliteration)
  .use(xAmzTargetComprehend20171127Startkeyphrasesdetectionjob)
  .use(xAmzTargetComprehend20171127Startpiientitiesdetectionjob)
  .use(xAmzTargetComprehend20171127Startsentimentdetectionjob)
  .use(xAmzTargetComprehend20171127Starttargetedsentimentdetectionjob)
  .use(xAmzTargetComprehend20171127Starttopicsdetectionjob)
  .use(xAmzTargetComprehend20171127Stopdominantlanguagedetectionjob)
  .use(xAmzTargetComprehend20171127Stopentitiesdetectionjob)
  .use(xAmzTargetComprehend20171127Stopeventsdetectionjob)
  .use(xAmzTargetComprehend20171127Stopkeyphrasesdetectionjob)
  .use(xAmzTargetComprehend20171127Stoppiientitiesdetectionjob)
  .use(xAmzTargetComprehend20171127Stopsentimentdetectionjob)
  .use(xAmzTargetComprehend20171127Stoptargetedsentimentdetectionjob)
  .use(xAmzTargetComprehend20171127Stoptrainingdocumentclassifier)
  .use(xAmzTargetComprehend20171127Stoptrainingentityrecognizer)
  .use(xAmzTargetComprehend20171127Tagresource)
  .use(xAmzTargetComprehend20171127Untagresource)
  .use(xAmzTargetComprehend20171127Updateendpoint)
  .use(xAmzTargetComprehend20171127Updateflywheel)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
