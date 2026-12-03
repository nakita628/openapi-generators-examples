import { Elysia } from 'elysia'
import { cancelimagecreation } from './modules/cancelimagecreation'
import { createcomponent } from './modules/createcomponent'
import { createcontainerrecipe } from './modules/createcontainerrecipe'
import { createdistributionconfiguration } from './modules/createdistributionconfiguration'
import { createimage } from './modules/createimage'
import { createimagepipeline } from './modules/createimagepipeline'
import { createimagerecipe } from './modules/createimagerecipe'
import { createinfrastructureconfiguration } from './modules/createinfrastructureconfiguration'
import { deletecomponentComponentbuildversionarn } from './modules/deletecomponentComponentbuildversionarn'
import { deletecontainerrecipeContainerrecipearn } from './modules/deletecontainerrecipeContainerrecipearn'
import { deletedistributionconfigurationDistributionconfigurationarn } from './modules/deletedistributionconfigurationDistributionconfigurationarn'
import { deleteimageImagebuildversionarn } from './modules/deleteimageImagebuildversionarn'
import { deleteimagepipelineImagepipelinearn } from './modules/deleteimagepipelineImagepipelinearn'
import { deleteimagerecipeImagerecipearn } from './modules/deleteimagerecipeImagerecipearn'
import { deleteinfrastructureconfigurationInfrastructureconfigurationarn } from './modules/deleteinfrastructureconfigurationInfrastructureconfigurationarn'
import { getcomponentComponentbuildversionarn } from './modules/getcomponentComponentbuildversionarn'
import { getcomponentpolicyComponentarn } from './modules/getcomponentpolicyComponentarn'
import { getcontainerrecipeContainerrecipearn } from './modules/getcontainerrecipeContainerrecipearn'
import { getcontainerrecipepolicyContainerrecipearn } from './modules/getcontainerrecipepolicyContainerrecipearn'
import { getdistributionconfigurationDistributionconfigurationarn } from './modules/getdistributionconfigurationDistributionconfigurationarn'
import { getimageImagebuildversionarn } from './modules/getimageImagebuildversionarn'
import { getimagepipelineImagepipelinearn } from './modules/getimagepipelineImagepipelinearn'
import { getimagepolicyImagearn } from './modules/getimagepolicyImagearn'
import { getimagerecipeImagerecipearn } from './modules/getimagerecipeImagerecipearn'
import { getimagerecipepolicyImagerecipearn } from './modules/getimagerecipepolicyImagerecipearn'
import { getinfrastructureconfigurationInfrastructureconfigurationarn } from './modules/getinfrastructureconfigurationInfrastructureconfigurationarn'
import { getworkflowexecutionWorkflowexecutionid } from './modules/getworkflowexecutionWorkflowexecutionid'
import { getworkflowstepexecutionStepexecutionid } from './modules/getworkflowstepexecutionStepexecutionid'
import { importcomponent } from './modules/importcomponent'
import { importvmimage } from './modules/importvmimage'
import { listcomponentbuildversions } from './modules/listcomponentbuildversions'
import { listcomponents } from './modules/listcomponents'
import { listcontainerrecipes } from './modules/listcontainerrecipes'
import { listdistributionconfigurations } from './modules/listdistributionconfigurations'
import { listimagebuildversions } from './modules/listimagebuildversions'
import { listimagepackages } from './modules/listimagepackages'
import { listimagepipelineimages } from './modules/listimagepipelineimages'
import { listimagepipelines } from './modules/listimagepipelines'
import { listimagerecipes } from './modules/listimagerecipes'
import { listimagescanfindingaggregations } from './modules/listimagescanfindingaggregations'
import { listimagescanfindings } from './modules/listimagescanfindings'
import { listimages } from './modules/listimages'
import { listinfrastructureconfigurations } from './modules/listinfrastructureconfigurations'
import { tags } from './modules/tags'
import { listworkflowexecutions } from './modules/listworkflowexecutions'
import { listworkflowstepexecutions } from './modules/listworkflowstepexecutions'
import { putcomponentpolicy } from './modules/putcomponentpolicy'
import { putcontainerrecipepolicy } from './modules/putcontainerrecipepolicy'
import { putimagepolicy } from './modules/putimagepolicy'
import { putimagerecipepolicy } from './modules/putimagerecipepolicy'
import { startimagepipelineexecution } from './modules/startimagepipelineexecution'
import { updatedistributionconfiguration } from './modules/updatedistributionconfiguration'
import { updateimagepipeline } from './modules/updateimagepipeline'
import { updateinfrastructureconfiguration } from './modules/updateinfrastructureconfiguration'

export const app = new Elysia()
  .use(cancelimagecreation)
  .use(createcomponent)
  .use(createcontainerrecipe)
  .use(createdistributionconfiguration)
  .use(createimage)
  .use(createimagepipeline)
  .use(createimagerecipe)
  .use(createinfrastructureconfiguration)
  .use(deletecomponentComponentbuildversionarn)
  .use(deletecontainerrecipeContainerrecipearn)
  .use(deletedistributionconfigurationDistributionconfigurationarn)
  .use(deleteimageImagebuildversionarn)
  .use(deleteimagepipelineImagepipelinearn)
  .use(deleteimagerecipeImagerecipearn)
  .use(deleteinfrastructureconfigurationInfrastructureconfigurationarn)
  .use(getcomponentComponentbuildversionarn)
  .use(getcomponentpolicyComponentarn)
  .use(getcontainerrecipeContainerrecipearn)
  .use(getcontainerrecipepolicyContainerrecipearn)
  .use(getdistributionconfigurationDistributionconfigurationarn)
  .use(getimageImagebuildversionarn)
  .use(getimagepipelineImagepipelinearn)
  .use(getimagepolicyImagearn)
  .use(getimagerecipeImagerecipearn)
  .use(getimagerecipepolicyImagerecipearn)
  .use(getinfrastructureconfigurationInfrastructureconfigurationarn)
  .use(getworkflowexecutionWorkflowexecutionid)
  .use(getworkflowstepexecutionStepexecutionid)
  .use(importcomponent)
  .use(importvmimage)
  .use(listcomponentbuildversions)
  .use(listcomponents)
  .use(listcontainerrecipes)
  .use(listdistributionconfigurations)
  .use(listimagebuildversions)
  .use(listimagepackages)
  .use(listimagepipelineimages)
  .use(listimagepipelines)
  .use(listimagerecipes)
  .use(listimagescanfindingaggregations)
  .use(listimagescanfindings)
  .use(listimages)
  .use(listinfrastructureconfigurations)
  .use(tags)
  .use(listworkflowexecutions)
  .use(listworkflowstepexecutions)
  .use(putcomponentpolicy)
  .use(putcontainerrecipepolicy)
  .use(putimagepolicy)
  .use(putimagerecipepolicy)
  .use(startimagepipelineexecution)
  .use(updatedistributionconfiguration)
  .use(updateimagepipeline)
  .use(updateinfrastructureconfiguration)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
