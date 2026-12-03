import { Elysia } from 'elysia'
import { xAmzTargetRekognitionserviceAssociatefaces } from './modules/xAmzTargetRekognitionserviceAssociatefaces'
import { xAmzTargetRekognitionserviceComparefaces } from './modules/xAmzTargetRekognitionserviceComparefaces'
import { xAmzTargetRekognitionserviceCopyprojectversion } from './modules/xAmzTargetRekognitionserviceCopyprojectversion'
import { xAmzTargetRekognitionserviceCreatecollection } from './modules/xAmzTargetRekognitionserviceCreatecollection'
import { xAmzTargetRekognitionserviceCreatedataset } from './modules/xAmzTargetRekognitionserviceCreatedataset'
import { xAmzTargetRekognitionserviceCreatefacelivenesssession } from './modules/xAmzTargetRekognitionserviceCreatefacelivenesssession'
import { xAmzTargetRekognitionserviceCreateproject } from './modules/xAmzTargetRekognitionserviceCreateproject'
import { xAmzTargetRekognitionserviceCreateprojectversion } from './modules/xAmzTargetRekognitionserviceCreateprojectversion'
import { xAmzTargetRekognitionserviceCreatestreamprocessor } from './modules/xAmzTargetRekognitionserviceCreatestreamprocessor'
import { xAmzTargetRekognitionserviceCreateuser } from './modules/xAmzTargetRekognitionserviceCreateuser'
import { xAmzTargetRekognitionserviceDeletecollection } from './modules/xAmzTargetRekognitionserviceDeletecollection'
import { xAmzTargetRekognitionserviceDeletedataset } from './modules/xAmzTargetRekognitionserviceDeletedataset'
import { xAmzTargetRekognitionserviceDeletefaces } from './modules/xAmzTargetRekognitionserviceDeletefaces'
import { xAmzTargetRekognitionserviceDeleteproject } from './modules/xAmzTargetRekognitionserviceDeleteproject'
import { xAmzTargetRekognitionserviceDeleteprojectpolicy } from './modules/xAmzTargetRekognitionserviceDeleteprojectpolicy'
import { xAmzTargetRekognitionserviceDeleteprojectversion } from './modules/xAmzTargetRekognitionserviceDeleteprojectversion'
import { xAmzTargetRekognitionserviceDeletestreamprocessor } from './modules/xAmzTargetRekognitionserviceDeletestreamprocessor'
import { xAmzTargetRekognitionserviceDeleteuser } from './modules/xAmzTargetRekognitionserviceDeleteuser'
import { xAmzTargetRekognitionserviceDescribecollection } from './modules/xAmzTargetRekognitionserviceDescribecollection'
import { xAmzTargetRekognitionserviceDescribedataset } from './modules/xAmzTargetRekognitionserviceDescribedataset'
import { xAmzTargetRekognitionserviceDescribeprojectversions } from './modules/xAmzTargetRekognitionserviceDescribeprojectversions'
import { xAmzTargetRekognitionserviceDescribeprojects } from './modules/xAmzTargetRekognitionserviceDescribeprojects'
import { xAmzTargetRekognitionserviceDescribestreamprocessor } from './modules/xAmzTargetRekognitionserviceDescribestreamprocessor'
import { xAmzTargetRekognitionserviceDetectcustomlabels } from './modules/xAmzTargetRekognitionserviceDetectcustomlabels'
import { xAmzTargetRekognitionserviceDetectfaces } from './modules/xAmzTargetRekognitionserviceDetectfaces'
import { xAmzTargetRekognitionserviceDetectlabels } from './modules/xAmzTargetRekognitionserviceDetectlabels'
import { xAmzTargetRekognitionserviceDetectmoderationlabels } from './modules/xAmzTargetRekognitionserviceDetectmoderationlabels'
import { xAmzTargetRekognitionserviceDetectprotectiveequipment } from './modules/xAmzTargetRekognitionserviceDetectprotectiveequipment'
import { xAmzTargetRekognitionserviceDetecttext } from './modules/xAmzTargetRekognitionserviceDetecttext'
import { xAmzTargetRekognitionserviceDisassociatefaces } from './modules/xAmzTargetRekognitionserviceDisassociatefaces'
import { xAmzTargetRekognitionserviceDistributedatasetentries } from './modules/xAmzTargetRekognitionserviceDistributedatasetentries'
import { xAmzTargetRekognitionserviceGetcelebrityinfo } from './modules/xAmzTargetRekognitionserviceGetcelebrityinfo'
import { xAmzTargetRekognitionserviceGetcelebrityrecognition } from './modules/xAmzTargetRekognitionserviceGetcelebrityrecognition'
import { xAmzTargetRekognitionserviceGetcontentmoderation } from './modules/xAmzTargetRekognitionserviceGetcontentmoderation'
import { xAmzTargetRekognitionserviceGetfacedetection } from './modules/xAmzTargetRekognitionserviceGetfacedetection'
import { xAmzTargetRekognitionserviceGetfacelivenesssessionresults } from './modules/xAmzTargetRekognitionserviceGetfacelivenesssessionresults'
import { xAmzTargetRekognitionserviceGetfacesearch } from './modules/xAmzTargetRekognitionserviceGetfacesearch'
import { xAmzTargetRekognitionserviceGetlabeldetection } from './modules/xAmzTargetRekognitionserviceGetlabeldetection'
import { xAmzTargetRekognitionserviceGetpersontracking } from './modules/xAmzTargetRekognitionserviceGetpersontracking'
import { xAmzTargetRekognitionserviceGetsegmentdetection } from './modules/xAmzTargetRekognitionserviceGetsegmentdetection'
import { xAmzTargetRekognitionserviceGettextdetection } from './modules/xAmzTargetRekognitionserviceGettextdetection'
import { xAmzTargetRekognitionserviceIndexfaces } from './modules/xAmzTargetRekognitionserviceIndexfaces'
import { xAmzTargetRekognitionserviceListcollections } from './modules/xAmzTargetRekognitionserviceListcollections'
import { xAmzTargetRekognitionserviceListdatasetentries } from './modules/xAmzTargetRekognitionserviceListdatasetentries'
import { xAmzTargetRekognitionserviceListdatasetlabels } from './modules/xAmzTargetRekognitionserviceListdatasetlabels'
import { xAmzTargetRekognitionserviceListfaces } from './modules/xAmzTargetRekognitionserviceListfaces'
import { xAmzTargetRekognitionserviceListprojectpolicies } from './modules/xAmzTargetRekognitionserviceListprojectpolicies'
import { xAmzTargetRekognitionserviceListstreamprocessors } from './modules/xAmzTargetRekognitionserviceListstreamprocessors'
import { xAmzTargetRekognitionserviceListtagsforresource } from './modules/xAmzTargetRekognitionserviceListtagsforresource'
import { xAmzTargetRekognitionserviceListusers } from './modules/xAmzTargetRekognitionserviceListusers'
import { xAmzTargetRekognitionservicePutprojectpolicy } from './modules/xAmzTargetRekognitionservicePutprojectpolicy'
import { xAmzTargetRekognitionserviceRecognizecelebrities } from './modules/xAmzTargetRekognitionserviceRecognizecelebrities'
import { xAmzTargetRekognitionserviceSearchfaces } from './modules/xAmzTargetRekognitionserviceSearchfaces'
import { xAmzTargetRekognitionserviceSearchfacesbyimage } from './modules/xAmzTargetRekognitionserviceSearchfacesbyimage'
import { xAmzTargetRekognitionserviceSearchusers } from './modules/xAmzTargetRekognitionserviceSearchusers'
import { xAmzTargetRekognitionserviceSearchusersbyimage } from './modules/xAmzTargetRekognitionserviceSearchusersbyimage'
import { xAmzTargetRekognitionserviceStartcelebrityrecognition } from './modules/xAmzTargetRekognitionserviceStartcelebrityrecognition'
import { xAmzTargetRekognitionserviceStartcontentmoderation } from './modules/xAmzTargetRekognitionserviceStartcontentmoderation'
import { xAmzTargetRekognitionserviceStartfacedetection } from './modules/xAmzTargetRekognitionserviceStartfacedetection'
import { xAmzTargetRekognitionserviceStartfacesearch } from './modules/xAmzTargetRekognitionserviceStartfacesearch'
import { xAmzTargetRekognitionserviceStartlabeldetection } from './modules/xAmzTargetRekognitionserviceStartlabeldetection'
import { xAmzTargetRekognitionserviceStartpersontracking } from './modules/xAmzTargetRekognitionserviceStartpersontracking'
import { xAmzTargetRekognitionserviceStartprojectversion } from './modules/xAmzTargetRekognitionserviceStartprojectversion'
import { xAmzTargetRekognitionserviceStartsegmentdetection } from './modules/xAmzTargetRekognitionserviceStartsegmentdetection'
import { xAmzTargetRekognitionserviceStartstreamprocessor } from './modules/xAmzTargetRekognitionserviceStartstreamprocessor'
import { xAmzTargetRekognitionserviceStarttextdetection } from './modules/xAmzTargetRekognitionserviceStarttextdetection'
import { xAmzTargetRekognitionserviceStopprojectversion } from './modules/xAmzTargetRekognitionserviceStopprojectversion'
import { xAmzTargetRekognitionserviceStopstreamprocessor } from './modules/xAmzTargetRekognitionserviceStopstreamprocessor'
import { xAmzTargetRekognitionserviceTagresource } from './modules/xAmzTargetRekognitionserviceTagresource'
import { xAmzTargetRekognitionserviceUntagresource } from './modules/xAmzTargetRekognitionserviceUntagresource'
import { xAmzTargetRekognitionserviceUpdatedatasetentries } from './modules/xAmzTargetRekognitionserviceUpdatedatasetentries'
import { xAmzTargetRekognitionserviceUpdatestreamprocessor } from './modules/xAmzTargetRekognitionserviceUpdatestreamprocessor'

export const app = new Elysia()
  .use(xAmzTargetRekognitionserviceAssociatefaces)
  .use(xAmzTargetRekognitionserviceComparefaces)
  .use(xAmzTargetRekognitionserviceCopyprojectversion)
  .use(xAmzTargetRekognitionserviceCreatecollection)
  .use(xAmzTargetRekognitionserviceCreatedataset)
  .use(xAmzTargetRekognitionserviceCreatefacelivenesssession)
  .use(xAmzTargetRekognitionserviceCreateproject)
  .use(xAmzTargetRekognitionserviceCreateprojectversion)
  .use(xAmzTargetRekognitionserviceCreatestreamprocessor)
  .use(xAmzTargetRekognitionserviceCreateuser)
  .use(xAmzTargetRekognitionserviceDeletecollection)
  .use(xAmzTargetRekognitionserviceDeletedataset)
  .use(xAmzTargetRekognitionserviceDeletefaces)
  .use(xAmzTargetRekognitionserviceDeleteproject)
  .use(xAmzTargetRekognitionserviceDeleteprojectpolicy)
  .use(xAmzTargetRekognitionserviceDeleteprojectversion)
  .use(xAmzTargetRekognitionserviceDeletestreamprocessor)
  .use(xAmzTargetRekognitionserviceDeleteuser)
  .use(xAmzTargetRekognitionserviceDescribecollection)
  .use(xAmzTargetRekognitionserviceDescribedataset)
  .use(xAmzTargetRekognitionserviceDescribeprojectversions)
  .use(xAmzTargetRekognitionserviceDescribeprojects)
  .use(xAmzTargetRekognitionserviceDescribestreamprocessor)
  .use(xAmzTargetRekognitionserviceDetectcustomlabels)
  .use(xAmzTargetRekognitionserviceDetectfaces)
  .use(xAmzTargetRekognitionserviceDetectlabels)
  .use(xAmzTargetRekognitionserviceDetectmoderationlabels)
  .use(xAmzTargetRekognitionserviceDetectprotectiveequipment)
  .use(xAmzTargetRekognitionserviceDetecttext)
  .use(xAmzTargetRekognitionserviceDisassociatefaces)
  .use(xAmzTargetRekognitionserviceDistributedatasetentries)
  .use(xAmzTargetRekognitionserviceGetcelebrityinfo)
  .use(xAmzTargetRekognitionserviceGetcelebrityrecognition)
  .use(xAmzTargetRekognitionserviceGetcontentmoderation)
  .use(xAmzTargetRekognitionserviceGetfacedetection)
  .use(xAmzTargetRekognitionserviceGetfacelivenesssessionresults)
  .use(xAmzTargetRekognitionserviceGetfacesearch)
  .use(xAmzTargetRekognitionserviceGetlabeldetection)
  .use(xAmzTargetRekognitionserviceGetpersontracking)
  .use(xAmzTargetRekognitionserviceGetsegmentdetection)
  .use(xAmzTargetRekognitionserviceGettextdetection)
  .use(xAmzTargetRekognitionserviceIndexfaces)
  .use(xAmzTargetRekognitionserviceListcollections)
  .use(xAmzTargetRekognitionserviceListdatasetentries)
  .use(xAmzTargetRekognitionserviceListdatasetlabels)
  .use(xAmzTargetRekognitionserviceListfaces)
  .use(xAmzTargetRekognitionserviceListprojectpolicies)
  .use(xAmzTargetRekognitionserviceListstreamprocessors)
  .use(xAmzTargetRekognitionserviceListtagsforresource)
  .use(xAmzTargetRekognitionserviceListusers)
  .use(xAmzTargetRekognitionservicePutprojectpolicy)
  .use(xAmzTargetRekognitionserviceRecognizecelebrities)
  .use(xAmzTargetRekognitionserviceSearchfaces)
  .use(xAmzTargetRekognitionserviceSearchfacesbyimage)
  .use(xAmzTargetRekognitionserviceSearchusers)
  .use(xAmzTargetRekognitionserviceSearchusersbyimage)
  .use(xAmzTargetRekognitionserviceStartcelebrityrecognition)
  .use(xAmzTargetRekognitionserviceStartcontentmoderation)
  .use(xAmzTargetRekognitionserviceStartfacedetection)
  .use(xAmzTargetRekognitionserviceStartfacesearch)
  .use(xAmzTargetRekognitionserviceStartlabeldetection)
  .use(xAmzTargetRekognitionserviceStartpersontracking)
  .use(xAmzTargetRekognitionserviceStartprojectversion)
  .use(xAmzTargetRekognitionserviceStartsegmentdetection)
  .use(xAmzTargetRekognitionserviceStartstreamprocessor)
  .use(xAmzTargetRekognitionserviceStarttextdetection)
  .use(xAmzTargetRekognitionserviceStopprojectversion)
  .use(xAmzTargetRekognitionserviceStopstreamprocessor)
  .use(xAmzTargetRekognitionserviceTagresource)
  .use(xAmzTargetRekognitionserviceUntagresource)
  .use(xAmzTargetRekognitionserviceUpdatedatasetentries)
  .use(xAmzTargetRekognitionserviceUpdatestreamprocessor)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
