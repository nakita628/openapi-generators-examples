import { Elysia } from 'elysia'
import { xAmzTargetSagemakerAddassociation } from './modules/xAmzTargetSagemakerAddassociation'
import { xAmzTargetSagemakerAddtags } from './modules/xAmzTargetSagemakerAddtags'
import { xAmzTargetSagemakerAssociatetrialcomponent } from './modules/xAmzTargetSagemakerAssociatetrialcomponent'
import { xAmzTargetSagemakerBatchdescribemodelpackage } from './modules/xAmzTargetSagemakerBatchdescribemodelpackage'
import { xAmzTargetSagemakerCreateaction } from './modules/xAmzTargetSagemakerCreateaction'
import { xAmzTargetSagemakerCreatealgorithm } from './modules/xAmzTargetSagemakerCreatealgorithm'
import { xAmzTargetSagemakerCreateapp } from './modules/xAmzTargetSagemakerCreateapp'
import { xAmzTargetSagemakerCreateappimageconfig } from './modules/xAmzTargetSagemakerCreateappimageconfig'
import { xAmzTargetSagemakerCreateartifact } from './modules/xAmzTargetSagemakerCreateartifact'
import { xAmzTargetSagemakerCreateautomljob } from './modules/xAmzTargetSagemakerCreateautomljob'
import { xAmzTargetSagemakerCreateautomljobv2 } from './modules/xAmzTargetSagemakerCreateautomljobv2'
import { xAmzTargetSagemakerCreatecoderepository } from './modules/xAmzTargetSagemakerCreatecoderepository'
import { xAmzTargetSagemakerCreatecompilationjob } from './modules/xAmzTargetSagemakerCreatecompilationjob'
import { xAmzTargetSagemakerCreatecontext } from './modules/xAmzTargetSagemakerCreatecontext'
import { xAmzTargetSagemakerCreatedataqualityjobdefinition } from './modules/xAmzTargetSagemakerCreatedataqualityjobdefinition'
import { xAmzTargetSagemakerCreatedevicefleet } from './modules/xAmzTargetSagemakerCreatedevicefleet'
import { xAmzTargetSagemakerCreatedomain } from './modules/xAmzTargetSagemakerCreatedomain'
import { xAmzTargetSagemakerCreateedgedeploymentplan } from './modules/xAmzTargetSagemakerCreateedgedeploymentplan'
import { xAmzTargetSagemakerCreateedgedeploymentstage } from './modules/xAmzTargetSagemakerCreateedgedeploymentstage'
import { xAmzTargetSagemakerCreateedgepackagingjob } from './modules/xAmzTargetSagemakerCreateedgepackagingjob'
import { xAmzTargetSagemakerCreateendpoint } from './modules/xAmzTargetSagemakerCreateendpoint'
import { xAmzTargetSagemakerCreateendpointconfig } from './modules/xAmzTargetSagemakerCreateendpointconfig'
import { xAmzTargetSagemakerCreateexperiment } from './modules/xAmzTargetSagemakerCreateexperiment'
import { xAmzTargetSagemakerCreatefeaturegroup } from './modules/xAmzTargetSagemakerCreatefeaturegroup'
import { xAmzTargetSagemakerCreateflowdefinition } from './modules/xAmzTargetSagemakerCreateflowdefinition'
import { xAmzTargetSagemakerCreatehub } from './modules/xAmzTargetSagemakerCreatehub'
import { xAmzTargetSagemakerCreatehumantaskui } from './modules/xAmzTargetSagemakerCreatehumantaskui'
import { xAmzTargetSagemakerCreatehyperparametertuningjob } from './modules/xAmzTargetSagemakerCreatehyperparametertuningjob'
import { xAmzTargetSagemakerCreateimage } from './modules/xAmzTargetSagemakerCreateimage'
import { xAmzTargetSagemakerCreateimageversion } from './modules/xAmzTargetSagemakerCreateimageversion'
import { xAmzTargetSagemakerCreateinferenceexperiment } from './modules/xAmzTargetSagemakerCreateinferenceexperiment'
import { xAmzTargetSagemakerCreateinferencerecommendationsjob } from './modules/xAmzTargetSagemakerCreateinferencerecommendationsjob'
import { xAmzTargetSagemakerCreatelabelingjob } from './modules/xAmzTargetSagemakerCreatelabelingjob'
import { xAmzTargetSagemakerCreatemodel } from './modules/xAmzTargetSagemakerCreatemodel'
import { xAmzTargetSagemakerCreatemodelbiasjobdefinition } from './modules/xAmzTargetSagemakerCreatemodelbiasjobdefinition'
import { xAmzTargetSagemakerCreatemodelcard } from './modules/xAmzTargetSagemakerCreatemodelcard'
import { xAmzTargetSagemakerCreatemodelcardexportjob } from './modules/xAmzTargetSagemakerCreatemodelcardexportjob'
import { xAmzTargetSagemakerCreatemodelexplainabilityjobdefinition } from './modules/xAmzTargetSagemakerCreatemodelexplainabilityjobdefinition'
import { xAmzTargetSagemakerCreatemodelpackage } from './modules/xAmzTargetSagemakerCreatemodelpackage'
import { xAmzTargetSagemakerCreatemodelpackagegroup } from './modules/xAmzTargetSagemakerCreatemodelpackagegroup'
import { xAmzTargetSagemakerCreatemodelqualityjobdefinition } from './modules/xAmzTargetSagemakerCreatemodelqualityjobdefinition'
import { xAmzTargetSagemakerCreatemonitoringschedule } from './modules/xAmzTargetSagemakerCreatemonitoringschedule'
import { xAmzTargetSagemakerCreatenotebookinstance } from './modules/xAmzTargetSagemakerCreatenotebookinstance'
import { xAmzTargetSagemakerCreatenotebookinstancelifecycleconfig } from './modules/xAmzTargetSagemakerCreatenotebookinstancelifecycleconfig'
import { xAmzTargetSagemakerCreatepipeline } from './modules/xAmzTargetSagemakerCreatepipeline'
import { xAmzTargetSagemakerCreatepresigneddomainurl } from './modules/xAmzTargetSagemakerCreatepresigneddomainurl'
import { xAmzTargetSagemakerCreatepresignednotebookinstanceurl } from './modules/xAmzTargetSagemakerCreatepresignednotebookinstanceurl'
import { xAmzTargetSagemakerCreateprocessingjob } from './modules/xAmzTargetSagemakerCreateprocessingjob'
import { xAmzTargetSagemakerCreateproject } from './modules/xAmzTargetSagemakerCreateproject'
import { xAmzTargetSagemakerCreatespace } from './modules/xAmzTargetSagemakerCreatespace'
import { xAmzTargetSagemakerCreatestudiolifecycleconfig } from './modules/xAmzTargetSagemakerCreatestudiolifecycleconfig'
import { xAmzTargetSagemakerCreatetrainingjob } from './modules/xAmzTargetSagemakerCreatetrainingjob'
import { xAmzTargetSagemakerCreatetransformjob } from './modules/xAmzTargetSagemakerCreatetransformjob'
import { xAmzTargetSagemakerCreatetrial } from './modules/xAmzTargetSagemakerCreatetrial'
import { xAmzTargetSagemakerCreatetrialcomponent } from './modules/xAmzTargetSagemakerCreatetrialcomponent'
import { xAmzTargetSagemakerCreateuserprofile } from './modules/xAmzTargetSagemakerCreateuserprofile'
import { xAmzTargetSagemakerCreateworkforce } from './modules/xAmzTargetSagemakerCreateworkforce'
import { xAmzTargetSagemakerCreateworkteam } from './modules/xAmzTargetSagemakerCreateworkteam'
import { xAmzTargetSagemakerDeleteaction } from './modules/xAmzTargetSagemakerDeleteaction'
import { xAmzTargetSagemakerDeletealgorithm } from './modules/xAmzTargetSagemakerDeletealgorithm'
import { xAmzTargetSagemakerDeleteapp } from './modules/xAmzTargetSagemakerDeleteapp'
import { xAmzTargetSagemakerDeleteappimageconfig } from './modules/xAmzTargetSagemakerDeleteappimageconfig'
import { xAmzTargetSagemakerDeleteartifact } from './modules/xAmzTargetSagemakerDeleteartifact'
import { xAmzTargetSagemakerDeleteassociation } from './modules/xAmzTargetSagemakerDeleteassociation'
import { xAmzTargetSagemakerDeletecoderepository } from './modules/xAmzTargetSagemakerDeletecoderepository'
import { xAmzTargetSagemakerDeletecontext } from './modules/xAmzTargetSagemakerDeletecontext'
import { xAmzTargetSagemakerDeletedataqualityjobdefinition } from './modules/xAmzTargetSagemakerDeletedataqualityjobdefinition'
import { xAmzTargetSagemakerDeletedevicefleet } from './modules/xAmzTargetSagemakerDeletedevicefleet'
import { xAmzTargetSagemakerDeletedomain } from './modules/xAmzTargetSagemakerDeletedomain'
import { xAmzTargetSagemakerDeleteedgedeploymentplan } from './modules/xAmzTargetSagemakerDeleteedgedeploymentplan'
import { xAmzTargetSagemakerDeleteedgedeploymentstage } from './modules/xAmzTargetSagemakerDeleteedgedeploymentstage'
import { xAmzTargetSagemakerDeleteendpoint } from './modules/xAmzTargetSagemakerDeleteendpoint'
import { xAmzTargetSagemakerDeleteendpointconfig } from './modules/xAmzTargetSagemakerDeleteendpointconfig'
import { xAmzTargetSagemakerDeleteexperiment } from './modules/xAmzTargetSagemakerDeleteexperiment'
import { xAmzTargetSagemakerDeletefeaturegroup } from './modules/xAmzTargetSagemakerDeletefeaturegroup'
import { xAmzTargetSagemakerDeleteflowdefinition } from './modules/xAmzTargetSagemakerDeleteflowdefinition'
import { xAmzTargetSagemakerDeletehub } from './modules/xAmzTargetSagemakerDeletehub'
import { xAmzTargetSagemakerDeletehubcontent } from './modules/xAmzTargetSagemakerDeletehubcontent'
import { xAmzTargetSagemakerDeletehumantaskui } from './modules/xAmzTargetSagemakerDeletehumantaskui'
import { xAmzTargetSagemakerDeleteimage } from './modules/xAmzTargetSagemakerDeleteimage'
import { xAmzTargetSagemakerDeleteimageversion } from './modules/xAmzTargetSagemakerDeleteimageversion'
import { xAmzTargetSagemakerDeleteinferenceexperiment } from './modules/xAmzTargetSagemakerDeleteinferenceexperiment'
import { xAmzTargetSagemakerDeletemodel } from './modules/xAmzTargetSagemakerDeletemodel'
import { xAmzTargetSagemakerDeletemodelbiasjobdefinition } from './modules/xAmzTargetSagemakerDeletemodelbiasjobdefinition'
import { xAmzTargetSagemakerDeletemodelcard } from './modules/xAmzTargetSagemakerDeletemodelcard'
import { xAmzTargetSagemakerDeletemodelexplainabilityjobdefinition } from './modules/xAmzTargetSagemakerDeletemodelexplainabilityjobdefinition'
import { xAmzTargetSagemakerDeletemodelpackage } from './modules/xAmzTargetSagemakerDeletemodelpackage'
import { xAmzTargetSagemakerDeletemodelpackagegroup } from './modules/xAmzTargetSagemakerDeletemodelpackagegroup'
import { xAmzTargetSagemakerDeletemodelpackagegrouppolicy } from './modules/xAmzTargetSagemakerDeletemodelpackagegrouppolicy'
import { xAmzTargetSagemakerDeletemodelqualityjobdefinition } from './modules/xAmzTargetSagemakerDeletemodelqualityjobdefinition'
import { xAmzTargetSagemakerDeletemonitoringschedule } from './modules/xAmzTargetSagemakerDeletemonitoringschedule'
import { xAmzTargetSagemakerDeletenotebookinstance } from './modules/xAmzTargetSagemakerDeletenotebookinstance'
import { xAmzTargetSagemakerDeletenotebookinstancelifecycleconfig } from './modules/xAmzTargetSagemakerDeletenotebookinstancelifecycleconfig'
import { xAmzTargetSagemakerDeletepipeline } from './modules/xAmzTargetSagemakerDeletepipeline'
import { xAmzTargetSagemakerDeleteproject } from './modules/xAmzTargetSagemakerDeleteproject'
import { xAmzTargetSagemakerDeletespace } from './modules/xAmzTargetSagemakerDeletespace'
import { xAmzTargetSagemakerDeletestudiolifecycleconfig } from './modules/xAmzTargetSagemakerDeletestudiolifecycleconfig'
import { xAmzTargetSagemakerDeletetags } from './modules/xAmzTargetSagemakerDeletetags'
import { xAmzTargetSagemakerDeletetrial } from './modules/xAmzTargetSagemakerDeletetrial'
import { xAmzTargetSagemakerDeletetrialcomponent } from './modules/xAmzTargetSagemakerDeletetrialcomponent'
import { xAmzTargetSagemakerDeleteuserprofile } from './modules/xAmzTargetSagemakerDeleteuserprofile'
import { xAmzTargetSagemakerDeleteworkforce } from './modules/xAmzTargetSagemakerDeleteworkforce'
import { xAmzTargetSagemakerDeleteworkteam } from './modules/xAmzTargetSagemakerDeleteworkteam'
import { xAmzTargetSagemakerDeregisterdevices } from './modules/xAmzTargetSagemakerDeregisterdevices'
import { xAmzTargetSagemakerDescribeaction } from './modules/xAmzTargetSagemakerDescribeaction'
import { xAmzTargetSagemakerDescribealgorithm } from './modules/xAmzTargetSagemakerDescribealgorithm'
import { xAmzTargetSagemakerDescribeapp } from './modules/xAmzTargetSagemakerDescribeapp'
import { xAmzTargetSagemakerDescribeappimageconfig } from './modules/xAmzTargetSagemakerDescribeappimageconfig'
import { xAmzTargetSagemakerDescribeartifact } from './modules/xAmzTargetSagemakerDescribeartifact'
import { xAmzTargetSagemakerDescribeautomljob } from './modules/xAmzTargetSagemakerDescribeautomljob'
import { xAmzTargetSagemakerDescribeautomljobv2 } from './modules/xAmzTargetSagemakerDescribeautomljobv2'
import { xAmzTargetSagemakerDescribecoderepository } from './modules/xAmzTargetSagemakerDescribecoderepository'
import { xAmzTargetSagemakerDescribecompilationjob } from './modules/xAmzTargetSagemakerDescribecompilationjob'
import { xAmzTargetSagemakerDescribecontext } from './modules/xAmzTargetSagemakerDescribecontext'
import { xAmzTargetSagemakerDescribedataqualityjobdefinition } from './modules/xAmzTargetSagemakerDescribedataqualityjobdefinition'
import { xAmzTargetSagemakerDescribedevice } from './modules/xAmzTargetSagemakerDescribedevice'
import { xAmzTargetSagemakerDescribedevicefleet } from './modules/xAmzTargetSagemakerDescribedevicefleet'
import { xAmzTargetSagemakerDescribedomain } from './modules/xAmzTargetSagemakerDescribedomain'
import { xAmzTargetSagemakerDescribeedgedeploymentplan } from './modules/xAmzTargetSagemakerDescribeedgedeploymentplan'
import { xAmzTargetSagemakerDescribeedgepackagingjob } from './modules/xAmzTargetSagemakerDescribeedgepackagingjob'
import { xAmzTargetSagemakerDescribeendpoint } from './modules/xAmzTargetSagemakerDescribeendpoint'
import { xAmzTargetSagemakerDescribeendpointconfig } from './modules/xAmzTargetSagemakerDescribeendpointconfig'
import { xAmzTargetSagemakerDescribeexperiment } from './modules/xAmzTargetSagemakerDescribeexperiment'
import { xAmzTargetSagemakerDescribefeaturegroup } from './modules/xAmzTargetSagemakerDescribefeaturegroup'
import { xAmzTargetSagemakerDescribefeaturemetadata } from './modules/xAmzTargetSagemakerDescribefeaturemetadata'
import { xAmzTargetSagemakerDescribeflowdefinition } from './modules/xAmzTargetSagemakerDescribeflowdefinition'
import { xAmzTargetSagemakerDescribehub } from './modules/xAmzTargetSagemakerDescribehub'
import { xAmzTargetSagemakerDescribehubcontent } from './modules/xAmzTargetSagemakerDescribehubcontent'
import { xAmzTargetSagemakerDescribehumantaskui } from './modules/xAmzTargetSagemakerDescribehumantaskui'
import { xAmzTargetSagemakerDescribehyperparametertuningjob } from './modules/xAmzTargetSagemakerDescribehyperparametertuningjob'
import { xAmzTargetSagemakerDescribeimage } from './modules/xAmzTargetSagemakerDescribeimage'
import { xAmzTargetSagemakerDescribeimageversion } from './modules/xAmzTargetSagemakerDescribeimageversion'
import { xAmzTargetSagemakerDescribeinferenceexperiment } from './modules/xAmzTargetSagemakerDescribeinferenceexperiment'
import { xAmzTargetSagemakerDescribeinferencerecommendationsjob } from './modules/xAmzTargetSagemakerDescribeinferencerecommendationsjob'
import { xAmzTargetSagemakerDescribelabelingjob } from './modules/xAmzTargetSagemakerDescribelabelingjob'
import { xAmzTargetSagemakerDescribelineagegroup } from './modules/xAmzTargetSagemakerDescribelineagegroup'
import { xAmzTargetSagemakerDescribemodel } from './modules/xAmzTargetSagemakerDescribemodel'
import { xAmzTargetSagemakerDescribemodelbiasjobdefinition } from './modules/xAmzTargetSagemakerDescribemodelbiasjobdefinition'
import { xAmzTargetSagemakerDescribemodelcard } from './modules/xAmzTargetSagemakerDescribemodelcard'
import { xAmzTargetSagemakerDescribemodelcardexportjob } from './modules/xAmzTargetSagemakerDescribemodelcardexportjob'
import { xAmzTargetSagemakerDescribemodelexplainabilityjobdefinition } from './modules/xAmzTargetSagemakerDescribemodelexplainabilityjobdefinition'
import { xAmzTargetSagemakerDescribemodelpackage } from './modules/xAmzTargetSagemakerDescribemodelpackage'
import { xAmzTargetSagemakerDescribemodelpackagegroup } from './modules/xAmzTargetSagemakerDescribemodelpackagegroup'
import { xAmzTargetSagemakerDescribemodelqualityjobdefinition } from './modules/xAmzTargetSagemakerDescribemodelqualityjobdefinition'
import { xAmzTargetSagemakerDescribemonitoringschedule } from './modules/xAmzTargetSagemakerDescribemonitoringschedule'
import { xAmzTargetSagemakerDescribenotebookinstance } from './modules/xAmzTargetSagemakerDescribenotebookinstance'
import { xAmzTargetSagemakerDescribenotebookinstancelifecycleconfig } from './modules/xAmzTargetSagemakerDescribenotebookinstancelifecycleconfig'
import { xAmzTargetSagemakerDescribepipeline } from './modules/xAmzTargetSagemakerDescribepipeline'
import { xAmzTargetSagemakerDescribepipelinedefinitionforexecution } from './modules/xAmzTargetSagemakerDescribepipelinedefinitionforexecution'
import { xAmzTargetSagemakerDescribepipelineexecution } from './modules/xAmzTargetSagemakerDescribepipelineexecution'
import { xAmzTargetSagemakerDescribeprocessingjob } from './modules/xAmzTargetSagemakerDescribeprocessingjob'
import { xAmzTargetSagemakerDescribeproject } from './modules/xAmzTargetSagemakerDescribeproject'
import { xAmzTargetSagemakerDescribespace } from './modules/xAmzTargetSagemakerDescribespace'
import { xAmzTargetSagemakerDescribestudiolifecycleconfig } from './modules/xAmzTargetSagemakerDescribestudiolifecycleconfig'
import { xAmzTargetSagemakerDescribesubscribedworkteam } from './modules/xAmzTargetSagemakerDescribesubscribedworkteam'
import { xAmzTargetSagemakerDescribetrainingjob } from './modules/xAmzTargetSagemakerDescribetrainingjob'
import { xAmzTargetSagemakerDescribetransformjob } from './modules/xAmzTargetSagemakerDescribetransformjob'
import { xAmzTargetSagemakerDescribetrial } from './modules/xAmzTargetSagemakerDescribetrial'
import { xAmzTargetSagemakerDescribetrialcomponent } from './modules/xAmzTargetSagemakerDescribetrialcomponent'
import { xAmzTargetSagemakerDescribeuserprofile } from './modules/xAmzTargetSagemakerDescribeuserprofile'
import { xAmzTargetSagemakerDescribeworkforce } from './modules/xAmzTargetSagemakerDescribeworkforce'
import { xAmzTargetSagemakerDescribeworkteam } from './modules/xAmzTargetSagemakerDescribeworkteam'
import { xAmzTargetSagemakerDisablesagemakerservicecatalogportfolio } from './modules/xAmzTargetSagemakerDisablesagemakerservicecatalogportfolio'
import { xAmzTargetSagemakerDisassociatetrialcomponent } from './modules/xAmzTargetSagemakerDisassociatetrialcomponent'
import { xAmzTargetSagemakerEnablesagemakerservicecatalogportfolio } from './modules/xAmzTargetSagemakerEnablesagemakerservicecatalogportfolio'
import { xAmzTargetSagemakerGetdevicefleetreport } from './modules/xAmzTargetSagemakerGetdevicefleetreport'
import { xAmzTargetSagemakerGetlineagegrouppolicy } from './modules/xAmzTargetSagemakerGetlineagegrouppolicy'
import { xAmzTargetSagemakerGetmodelpackagegrouppolicy } from './modules/xAmzTargetSagemakerGetmodelpackagegrouppolicy'
import { xAmzTargetSagemakerGetsagemakerservicecatalogportfoliostatus } from './modules/xAmzTargetSagemakerGetsagemakerservicecatalogportfoliostatus'
import { xAmzTargetSagemakerGetsearchsuggestions } from './modules/xAmzTargetSagemakerGetsearchsuggestions'
import { xAmzTargetSagemakerImporthubcontent } from './modules/xAmzTargetSagemakerImporthubcontent'
import { xAmzTargetSagemakerListactions } from './modules/xAmzTargetSagemakerListactions'
import { xAmzTargetSagemakerListalgorithms } from './modules/xAmzTargetSagemakerListalgorithms'
import { xAmzTargetSagemakerListaliases } from './modules/xAmzTargetSagemakerListaliases'
import { xAmzTargetSagemakerListappimageconfigs } from './modules/xAmzTargetSagemakerListappimageconfigs'
import { xAmzTargetSagemakerListapps } from './modules/xAmzTargetSagemakerListapps'
import { xAmzTargetSagemakerListartifacts } from './modules/xAmzTargetSagemakerListartifacts'
import { xAmzTargetSagemakerListassociations } from './modules/xAmzTargetSagemakerListassociations'
import { xAmzTargetSagemakerListautomljobs } from './modules/xAmzTargetSagemakerListautomljobs'
import { xAmzTargetSagemakerListcandidatesforautomljob } from './modules/xAmzTargetSagemakerListcandidatesforautomljob'
import { xAmzTargetSagemakerListcoderepositories } from './modules/xAmzTargetSagemakerListcoderepositories'
import { xAmzTargetSagemakerListcompilationjobs } from './modules/xAmzTargetSagemakerListcompilationjobs'
import { xAmzTargetSagemakerListcontexts } from './modules/xAmzTargetSagemakerListcontexts'
import { xAmzTargetSagemakerListdataqualityjobdefinitions } from './modules/xAmzTargetSagemakerListdataqualityjobdefinitions'
import { xAmzTargetSagemakerListdevicefleets } from './modules/xAmzTargetSagemakerListdevicefleets'
import { xAmzTargetSagemakerListdevices } from './modules/xAmzTargetSagemakerListdevices'
import { xAmzTargetSagemakerListdomains } from './modules/xAmzTargetSagemakerListdomains'
import { xAmzTargetSagemakerListedgedeploymentplans } from './modules/xAmzTargetSagemakerListedgedeploymentplans'
import { xAmzTargetSagemakerListedgepackagingjobs } from './modules/xAmzTargetSagemakerListedgepackagingjobs'
import { xAmzTargetSagemakerListendpointconfigs } from './modules/xAmzTargetSagemakerListendpointconfigs'
import { xAmzTargetSagemakerListendpoints } from './modules/xAmzTargetSagemakerListendpoints'
import { xAmzTargetSagemakerListexperiments } from './modules/xAmzTargetSagemakerListexperiments'
import { xAmzTargetSagemakerListfeaturegroups } from './modules/xAmzTargetSagemakerListfeaturegroups'
import { xAmzTargetSagemakerListflowdefinitions } from './modules/xAmzTargetSagemakerListflowdefinitions'
import { xAmzTargetSagemakerListhubcontentversions } from './modules/xAmzTargetSagemakerListhubcontentversions'
import { xAmzTargetSagemakerListhubcontents } from './modules/xAmzTargetSagemakerListhubcontents'
import { xAmzTargetSagemakerListhubs } from './modules/xAmzTargetSagemakerListhubs'
import { xAmzTargetSagemakerListhumantaskuis } from './modules/xAmzTargetSagemakerListhumantaskuis'
import { xAmzTargetSagemakerListhyperparametertuningjobs } from './modules/xAmzTargetSagemakerListhyperparametertuningjobs'
import { xAmzTargetSagemakerListimageversions } from './modules/xAmzTargetSagemakerListimageversions'
import { xAmzTargetSagemakerListimages } from './modules/xAmzTargetSagemakerListimages'
import { xAmzTargetSagemakerListinferenceexperiments } from './modules/xAmzTargetSagemakerListinferenceexperiments'
import { xAmzTargetSagemakerListinferencerecommendationsjobsteps } from './modules/xAmzTargetSagemakerListinferencerecommendationsjobsteps'
import { xAmzTargetSagemakerListinferencerecommendationsjobs } from './modules/xAmzTargetSagemakerListinferencerecommendationsjobs'
import { xAmzTargetSagemakerListlabelingjobs } from './modules/xAmzTargetSagemakerListlabelingjobs'
import { xAmzTargetSagemakerListlabelingjobsforworkteam } from './modules/xAmzTargetSagemakerListlabelingjobsforworkteam'
import { xAmzTargetSagemakerListlineagegroups } from './modules/xAmzTargetSagemakerListlineagegroups'
import { xAmzTargetSagemakerListmodelbiasjobdefinitions } from './modules/xAmzTargetSagemakerListmodelbiasjobdefinitions'
import { xAmzTargetSagemakerListmodelcardexportjobs } from './modules/xAmzTargetSagemakerListmodelcardexportjobs'
import { xAmzTargetSagemakerListmodelcardversions } from './modules/xAmzTargetSagemakerListmodelcardversions'
import { xAmzTargetSagemakerListmodelcards } from './modules/xAmzTargetSagemakerListmodelcards'
import { xAmzTargetSagemakerListmodelexplainabilityjobdefinitions } from './modules/xAmzTargetSagemakerListmodelexplainabilityjobdefinitions'
import { xAmzTargetSagemakerListmodelmetadata } from './modules/xAmzTargetSagemakerListmodelmetadata'
import { xAmzTargetSagemakerListmodelpackagegroups } from './modules/xAmzTargetSagemakerListmodelpackagegroups'
import { xAmzTargetSagemakerListmodelpackages } from './modules/xAmzTargetSagemakerListmodelpackages'
import { xAmzTargetSagemakerListmodelqualityjobdefinitions } from './modules/xAmzTargetSagemakerListmodelqualityjobdefinitions'
import { xAmzTargetSagemakerListmodels } from './modules/xAmzTargetSagemakerListmodels'
import { xAmzTargetSagemakerListmonitoringalerthistory } from './modules/xAmzTargetSagemakerListmonitoringalerthistory'
import { xAmzTargetSagemakerListmonitoringalerts } from './modules/xAmzTargetSagemakerListmonitoringalerts'
import { xAmzTargetSagemakerListmonitoringexecutions } from './modules/xAmzTargetSagemakerListmonitoringexecutions'
import { xAmzTargetSagemakerListmonitoringschedules } from './modules/xAmzTargetSagemakerListmonitoringschedules'
import { xAmzTargetSagemakerListnotebookinstancelifecycleconfigs } from './modules/xAmzTargetSagemakerListnotebookinstancelifecycleconfigs'
import { xAmzTargetSagemakerListnotebookinstances } from './modules/xAmzTargetSagemakerListnotebookinstances'
import { xAmzTargetSagemakerListpipelineexecutionsteps } from './modules/xAmzTargetSagemakerListpipelineexecutionsteps'
import { xAmzTargetSagemakerListpipelineexecutions } from './modules/xAmzTargetSagemakerListpipelineexecutions'
import { xAmzTargetSagemakerListpipelineparametersforexecution } from './modules/xAmzTargetSagemakerListpipelineparametersforexecution'
import { xAmzTargetSagemakerListpipelines } from './modules/xAmzTargetSagemakerListpipelines'
import { xAmzTargetSagemakerListprocessingjobs } from './modules/xAmzTargetSagemakerListprocessingjobs'
import { xAmzTargetSagemakerListprojects } from './modules/xAmzTargetSagemakerListprojects'
import { xAmzTargetSagemakerListspaces } from './modules/xAmzTargetSagemakerListspaces'
import { xAmzTargetSagemakerListstagedevices } from './modules/xAmzTargetSagemakerListstagedevices'
import { xAmzTargetSagemakerListstudiolifecycleconfigs } from './modules/xAmzTargetSagemakerListstudiolifecycleconfigs'
import { xAmzTargetSagemakerListsubscribedworkteams } from './modules/xAmzTargetSagemakerListsubscribedworkteams'
import { xAmzTargetSagemakerListtags } from './modules/xAmzTargetSagemakerListtags'
import { xAmzTargetSagemakerListtrainingjobs } from './modules/xAmzTargetSagemakerListtrainingjobs'
import { xAmzTargetSagemakerListtrainingjobsforhyperparametertuningjob } from './modules/xAmzTargetSagemakerListtrainingjobsforhyperparametertuningjob'
import { xAmzTargetSagemakerListtransformjobs } from './modules/xAmzTargetSagemakerListtransformjobs'
import { xAmzTargetSagemakerListtrialcomponents } from './modules/xAmzTargetSagemakerListtrialcomponents'
import { xAmzTargetSagemakerListtrials } from './modules/xAmzTargetSagemakerListtrials'
import { xAmzTargetSagemakerListuserprofiles } from './modules/xAmzTargetSagemakerListuserprofiles'
import { xAmzTargetSagemakerListworkforces } from './modules/xAmzTargetSagemakerListworkforces'
import { xAmzTargetSagemakerListworkteams } from './modules/xAmzTargetSagemakerListworkteams'
import { xAmzTargetSagemakerPutmodelpackagegrouppolicy } from './modules/xAmzTargetSagemakerPutmodelpackagegrouppolicy'
import { xAmzTargetSagemakerQuerylineage } from './modules/xAmzTargetSagemakerQuerylineage'
import { xAmzTargetSagemakerRegisterdevices } from './modules/xAmzTargetSagemakerRegisterdevices'
import { xAmzTargetSagemakerRenderuitemplate } from './modules/xAmzTargetSagemakerRenderuitemplate'
import { xAmzTargetSagemakerRetrypipelineexecution } from './modules/xAmzTargetSagemakerRetrypipelineexecution'
import { xAmzTargetSagemakerSearch } from './modules/xAmzTargetSagemakerSearch'
import { xAmzTargetSagemakerSendpipelineexecutionstepfailure } from './modules/xAmzTargetSagemakerSendpipelineexecutionstepfailure'
import { xAmzTargetSagemakerSendpipelineexecutionstepsuccess } from './modules/xAmzTargetSagemakerSendpipelineexecutionstepsuccess'
import { xAmzTargetSagemakerStartedgedeploymentstage } from './modules/xAmzTargetSagemakerStartedgedeploymentstage'
import { xAmzTargetSagemakerStartinferenceexperiment } from './modules/xAmzTargetSagemakerStartinferenceexperiment'
import { xAmzTargetSagemakerStartmonitoringschedule } from './modules/xAmzTargetSagemakerStartmonitoringschedule'
import { xAmzTargetSagemakerStartnotebookinstance } from './modules/xAmzTargetSagemakerStartnotebookinstance'
import { xAmzTargetSagemakerStartpipelineexecution } from './modules/xAmzTargetSagemakerStartpipelineexecution'
import { xAmzTargetSagemakerStopautomljob } from './modules/xAmzTargetSagemakerStopautomljob'
import { xAmzTargetSagemakerStopcompilationjob } from './modules/xAmzTargetSagemakerStopcompilationjob'
import { xAmzTargetSagemakerStopedgedeploymentstage } from './modules/xAmzTargetSagemakerStopedgedeploymentstage'
import { xAmzTargetSagemakerStopedgepackagingjob } from './modules/xAmzTargetSagemakerStopedgepackagingjob'
import { xAmzTargetSagemakerStophyperparametertuningjob } from './modules/xAmzTargetSagemakerStophyperparametertuningjob'
import { xAmzTargetSagemakerStopinferenceexperiment } from './modules/xAmzTargetSagemakerStopinferenceexperiment'
import { xAmzTargetSagemakerStopinferencerecommendationsjob } from './modules/xAmzTargetSagemakerStopinferencerecommendationsjob'
import { xAmzTargetSagemakerStoplabelingjob } from './modules/xAmzTargetSagemakerStoplabelingjob'
import { xAmzTargetSagemakerStopmonitoringschedule } from './modules/xAmzTargetSagemakerStopmonitoringschedule'
import { xAmzTargetSagemakerStopnotebookinstance } from './modules/xAmzTargetSagemakerStopnotebookinstance'
import { xAmzTargetSagemakerStoppipelineexecution } from './modules/xAmzTargetSagemakerStoppipelineexecution'
import { xAmzTargetSagemakerStopprocessingjob } from './modules/xAmzTargetSagemakerStopprocessingjob'
import { xAmzTargetSagemakerStoptrainingjob } from './modules/xAmzTargetSagemakerStoptrainingjob'
import { xAmzTargetSagemakerStoptransformjob } from './modules/xAmzTargetSagemakerStoptransformjob'
import { xAmzTargetSagemakerUpdateaction } from './modules/xAmzTargetSagemakerUpdateaction'
import { xAmzTargetSagemakerUpdateappimageconfig } from './modules/xAmzTargetSagemakerUpdateappimageconfig'
import { xAmzTargetSagemakerUpdateartifact } from './modules/xAmzTargetSagemakerUpdateartifact'
import { xAmzTargetSagemakerUpdatecoderepository } from './modules/xAmzTargetSagemakerUpdatecoderepository'
import { xAmzTargetSagemakerUpdatecontext } from './modules/xAmzTargetSagemakerUpdatecontext'
import { xAmzTargetSagemakerUpdatedevicefleet } from './modules/xAmzTargetSagemakerUpdatedevicefleet'
import { xAmzTargetSagemakerUpdatedevices } from './modules/xAmzTargetSagemakerUpdatedevices'
import { xAmzTargetSagemakerUpdatedomain } from './modules/xAmzTargetSagemakerUpdatedomain'
import { xAmzTargetSagemakerUpdateendpoint } from './modules/xAmzTargetSagemakerUpdateendpoint'
import { xAmzTargetSagemakerUpdateendpointweightsandcapacities } from './modules/xAmzTargetSagemakerUpdateendpointweightsandcapacities'
import { xAmzTargetSagemakerUpdateexperiment } from './modules/xAmzTargetSagemakerUpdateexperiment'
import { xAmzTargetSagemakerUpdatefeaturegroup } from './modules/xAmzTargetSagemakerUpdatefeaturegroup'
import { xAmzTargetSagemakerUpdatefeaturemetadata } from './modules/xAmzTargetSagemakerUpdatefeaturemetadata'
import { xAmzTargetSagemakerUpdatehub } from './modules/xAmzTargetSagemakerUpdatehub'
import { xAmzTargetSagemakerUpdateimage } from './modules/xAmzTargetSagemakerUpdateimage'
import { xAmzTargetSagemakerUpdateimageversion } from './modules/xAmzTargetSagemakerUpdateimageversion'
import { xAmzTargetSagemakerUpdateinferenceexperiment } from './modules/xAmzTargetSagemakerUpdateinferenceexperiment'
import { xAmzTargetSagemakerUpdatemodelcard } from './modules/xAmzTargetSagemakerUpdatemodelcard'
import { xAmzTargetSagemakerUpdatemodelpackage } from './modules/xAmzTargetSagemakerUpdatemodelpackage'
import { xAmzTargetSagemakerUpdatemonitoringalert } from './modules/xAmzTargetSagemakerUpdatemonitoringalert'
import { xAmzTargetSagemakerUpdatemonitoringschedule } from './modules/xAmzTargetSagemakerUpdatemonitoringschedule'
import { xAmzTargetSagemakerUpdatenotebookinstance } from './modules/xAmzTargetSagemakerUpdatenotebookinstance'
import { xAmzTargetSagemakerUpdatenotebookinstancelifecycleconfig } from './modules/xAmzTargetSagemakerUpdatenotebookinstancelifecycleconfig'
import { xAmzTargetSagemakerUpdatepipeline } from './modules/xAmzTargetSagemakerUpdatepipeline'
import { xAmzTargetSagemakerUpdatepipelineexecution } from './modules/xAmzTargetSagemakerUpdatepipelineexecution'
import { xAmzTargetSagemakerUpdateproject } from './modules/xAmzTargetSagemakerUpdateproject'
import { xAmzTargetSagemakerUpdatespace } from './modules/xAmzTargetSagemakerUpdatespace'
import { xAmzTargetSagemakerUpdatetrainingjob } from './modules/xAmzTargetSagemakerUpdatetrainingjob'
import { xAmzTargetSagemakerUpdatetrial } from './modules/xAmzTargetSagemakerUpdatetrial'
import { xAmzTargetSagemakerUpdatetrialcomponent } from './modules/xAmzTargetSagemakerUpdatetrialcomponent'
import { xAmzTargetSagemakerUpdateuserprofile } from './modules/xAmzTargetSagemakerUpdateuserprofile'
import { xAmzTargetSagemakerUpdateworkforce } from './modules/xAmzTargetSagemakerUpdateworkforce'
import { xAmzTargetSagemakerUpdateworkteam } from './modules/xAmzTargetSagemakerUpdateworkteam'

export const app = new Elysia()
  .use(xAmzTargetSagemakerAddassociation)
  .use(xAmzTargetSagemakerAddtags)
  .use(xAmzTargetSagemakerAssociatetrialcomponent)
  .use(xAmzTargetSagemakerBatchdescribemodelpackage)
  .use(xAmzTargetSagemakerCreateaction)
  .use(xAmzTargetSagemakerCreatealgorithm)
  .use(xAmzTargetSagemakerCreateapp)
  .use(xAmzTargetSagemakerCreateappimageconfig)
  .use(xAmzTargetSagemakerCreateartifact)
  .use(xAmzTargetSagemakerCreateautomljob)
  .use(xAmzTargetSagemakerCreateautomljobv2)
  .use(xAmzTargetSagemakerCreatecoderepository)
  .use(xAmzTargetSagemakerCreatecompilationjob)
  .use(xAmzTargetSagemakerCreatecontext)
  .use(xAmzTargetSagemakerCreatedataqualityjobdefinition)
  .use(xAmzTargetSagemakerCreatedevicefleet)
  .use(xAmzTargetSagemakerCreatedomain)
  .use(xAmzTargetSagemakerCreateedgedeploymentplan)
  .use(xAmzTargetSagemakerCreateedgedeploymentstage)
  .use(xAmzTargetSagemakerCreateedgepackagingjob)
  .use(xAmzTargetSagemakerCreateendpoint)
  .use(xAmzTargetSagemakerCreateendpointconfig)
  .use(xAmzTargetSagemakerCreateexperiment)
  .use(xAmzTargetSagemakerCreatefeaturegroup)
  .use(xAmzTargetSagemakerCreateflowdefinition)
  .use(xAmzTargetSagemakerCreatehub)
  .use(xAmzTargetSagemakerCreatehumantaskui)
  .use(xAmzTargetSagemakerCreatehyperparametertuningjob)
  .use(xAmzTargetSagemakerCreateimage)
  .use(xAmzTargetSagemakerCreateimageversion)
  .use(xAmzTargetSagemakerCreateinferenceexperiment)
  .use(xAmzTargetSagemakerCreateinferencerecommendationsjob)
  .use(xAmzTargetSagemakerCreatelabelingjob)
  .use(xAmzTargetSagemakerCreatemodel)
  .use(xAmzTargetSagemakerCreatemodelbiasjobdefinition)
  .use(xAmzTargetSagemakerCreatemodelcard)
  .use(xAmzTargetSagemakerCreatemodelcardexportjob)
  .use(xAmzTargetSagemakerCreatemodelexplainabilityjobdefinition)
  .use(xAmzTargetSagemakerCreatemodelpackage)
  .use(xAmzTargetSagemakerCreatemodelpackagegroup)
  .use(xAmzTargetSagemakerCreatemodelqualityjobdefinition)
  .use(xAmzTargetSagemakerCreatemonitoringschedule)
  .use(xAmzTargetSagemakerCreatenotebookinstance)
  .use(xAmzTargetSagemakerCreatenotebookinstancelifecycleconfig)
  .use(xAmzTargetSagemakerCreatepipeline)
  .use(xAmzTargetSagemakerCreatepresigneddomainurl)
  .use(xAmzTargetSagemakerCreatepresignednotebookinstanceurl)
  .use(xAmzTargetSagemakerCreateprocessingjob)
  .use(xAmzTargetSagemakerCreateproject)
  .use(xAmzTargetSagemakerCreatespace)
  .use(xAmzTargetSagemakerCreatestudiolifecycleconfig)
  .use(xAmzTargetSagemakerCreatetrainingjob)
  .use(xAmzTargetSagemakerCreatetransformjob)
  .use(xAmzTargetSagemakerCreatetrial)
  .use(xAmzTargetSagemakerCreatetrialcomponent)
  .use(xAmzTargetSagemakerCreateuserprofile)
  .use(xAmzTargetSagemakerCreateworkforce)
  .use(xAmzTargetSagemakerCreateworkteam)
  .use(xAmzTargetSagemakerDeleteaction)
  .use(xAmzTargetSagemakerDeletealgorithm)
  .use(xAmzTargetSagemakerDeleteapp)
  .use(xAmzTargetSagemakerDeleteappimageconfig)
  .use(xAmzTargetSagemakerDeleteartifact)
  .use(xAmzTargetSagemakerDeleteassociation)
  .use(xAmzTargetSagemakerDeletecoderepository)
  .use(xAmzTargetSagemakerDeletecontext)
  .use(xAmzTargetSagemakerDeletedataqualityjobdefinition)
  .use(xAmzTargetSagemakerDeletedevicefleet)
  .use(xAmzTargetSagemakerDeletedomain)
  .use(xAmzTargetSagemakerDeleteedgedeploymentplan)
  .use(xAmzTargetSagemakerDeleteedgedeploymentstage)
  .use(xAmzTargetSagemakerDeleteendpoint)
  .use(xAmzTargetSagemakerDeleteendpointconfig)
  .use(xAmzTargetSagemakerDeleteexperiment)
  .use(xAmzTargetSagemakerDeletefeaturegroup)
  .use(xAmzTargetSagemakerDeleteflowdefinition)
  .use(xAmzTargetSagemakerDeletehub)
  .use(xAmzTargetSagemakerDeletehubcontent)
  .use(xAmzTargetSagemakerDeletehumantaskui)
  .use(xAmzTargetSagemakerDeleteimage)
  .use(xAmzTargetSagemakerDeleteimageversion)
  .use(xAmzTargetSagemakerDeleteinferenceexperiment)
  .use(xAmzTargetSagemakerDeletemodel)
  .use(xAmzTargetSagemakerDeletemodelbiasjobdefinition)
  .use(xAmzTargetSagemakerDeletemodelcard)
  .use(xAmzTargetSagemakerDeletemodelexplainabilityjobdefinition)
  .use(xAmzTargetSagemakerDeletemodelpackage)
  .use(xAmzTargetSagemakerDeletemodelpackagegroup)
  .use(xAmzTargetSagemakerDeletemodelpackagegrouppolicy)
  .use(xAmzTargetSagemakerDeletemodelqualityjobdefinition)
  .use(xAmzTargetSagemakerDeletemonitoringschedule)
  .use(xAmzTargetSagemakerDeletenotebookinstance)
  .use(xAmzTargetSagemakerDeletenotebookinstancelifecycleconfig)
  .use(xAmzTargetSagemakerDeletepipeline)
  .use(xAmzTargetSagemakerDeleteproject)
  .use(xAmzTargetSagemakerDeletespace)
  .use(xAmzTargetSagemakerDeletestudiolifecycleconfig)
  .use(xAmzTargetSagemakerDeletetags)
  .use(xAmzTargetSagemakerDeletetrial)
  .use(xAmzTargetSagemakerDeletetrialcomponent)
  .use(xAmzTargetSagemakerDeleteuserprofile)
  .use(xAmzTargetSagemakerDeleteworkforce)
  .use(xAmzTargetSagemakerDeleteworkteam)
  .use(xAmzTargetSagemakerDeregisterdevices)
  .use(xAmzTargetSagemakerDescribeaction)
  .use(xAmzTargetSagemakerDescribealgorithm)
  .use(xAmzTargetSagemakerDescribeapp)
  .use(xAmzTargetSagemakerDescribeappimageconfig)
  .use(xAmzTargetSagemakerDescribeartifact)
  .use(xAmzTargetSagemakerDescribeautomljob)
  .use(xAmzTargetSagemakerDescribeautomljobv2)
  .use(xAmzTargetSagemakerDescribecoderepository)
  .use(xAmzTargetSagemakerDescribecompilationjob)
  .use(xAmzTargetSagemakerDescribecontext)
  .use(xAmzTargetSagemakerDescribedataqualityjobdefinition)
  .use(xAmzTargetSagemakerDescribedevice)
  .use(xAmzTargetSagemakerDescribedevicefleet)
  .use(xAmzTargetSagemakerDescribedomain)
  .use(xAmzTargetSagemakerDescribeedgedeploymentplan)
  .use(xAmzTargetSagemakerDescribeedgepackagingjob)
  .use(xAmzTargetSagemakerDescribeendpoint)
  .use(xAmzTargetSagemakerDescribeendpointconfig)
  .use(xAmzTargetSagemakerDescribeexperiment)
  .use(xAmzTargetSagemakerDescribefeaturegroup)
  .use(xAmzTargetSagemakerDescribefeaturemetadata)
  .use(xAmzTargetSagemakerDescribeflowdefinition)
  .use(xAmzTargetSagemakerDescribehub)
  .use(xAmzTargetSagemakerDescribehubcontent)
  .use(xAmzTargetSagemakerDescribehumantaskui)
  .use(xAmzTargetSagemakerDescribehyperparametertuningjob)
  .use(xAmzTargetSagemakerDescribeimage)
  .use(xAmzTargetSagemakerDescribeimageversion)
  .use(xAmzTargetSagemakerDescribeinferenceexperiment)
  .use(xAmzTargetSagemakerDescribeinferencerecommendationsjob)
  .use(xAmzTargetSagemakerDescribelabelingjob)
  .use(xAmzTargetSagemakerDescribelineagegroup)
  .use(xAmzTargetSagemakerDescribemodel)
  .use(xAmzTargetSagemakerDescribemodelbiasjobdefinition)
  .use(xAmzTargetSagemakerDescribemodelcard)
  .use(xAmzTargetSagemakerDescribemodelcardexportjob)
  .use(xAmzTargetSagemakerDescribemodelexplainabilityjobdefinition)
  .use(xAmzTargetSagemakerDescribemodelpackage)
  .use(xAmzTargetSagemakerDescribemodelpackagegroup)
  .use(xAmzTargetSagemakerDescribemodelqualityjobdefinition)
  .use(xAmzTargetSagemakerDescribemonitoringschedule)
  .use(xAmzTargetSagemakerDescribenotebookinstance)
  .use(xAmzTargetSagemakerDescribenotebookinstancelifecycleconfig)
  .use(xAmzTargetSagemakerDescribepipeline)
  .use(xAmzTargetSagemakerDescribepipelinedefinitionforexecution)
  .use(xAmzTargetSagemakerDescribepipelineexecution)
  .use(xAmzTargetSagemakerDescribeprocessingjob)
  .use(xAmzTargetSagemakerDescribeproject)
  .use(xAmzTargetSagemakerDescribespace)
  .use(xAmzTargetSagemakerDescribestudiolifecycleconfig)
  .use(xAmzTargetSagemakerDescribesubscribedworkteam)
  .use(xAmzTargetSagemakerDescribetrainingjob)
  .use(xAmzTargetSagemakerDescribetransformjob)
  .use(xAmzTargetSagemakerDescribetrial)
  .use(xAmzTargetSagemakerDescribetrialcomponent)
  .use(xAmzTargetSagemakerDescribeuserprofile)
  .use(xAmzTargetSagemakerDescribeworkforce)
  .use(xAmzTargetSagemakerDescribeworkteam)
  .use(xAmzTargetSagemakerDisablesagemakerservicecatalogportfolio)
  .use(xAmzTargetSagemakerDisassociatetrialcomponent)
  .use(xAmzTargetSagemakerEnablesagemakerservicecatalogportfolio)
  .use(xAmzTargetSagemakerGetdevicefleetreport)
  .use(xAmzTargetSagemakerGetlineagegrouppolicy)
  .use(xAmzTargetSagemakerGetmodelpackagegrouppolicy)
  .use(xAmzTargetSagemakerGetsagemakerservicecatalogportfoliostatus)
  .use(xAmzTargetSagemakerGetsearchsuggestions)
  .use(xAmzTargetSagemakerImporthubcontent)
  .use(xAmzTargetSagemakerListactions)
  .use(xAmzTargetSagemakerListalgorithms)
  .use(xAmzTargetSagemakerListaliases)
  .use(xAmzTargetSagemakerListappimageconfigs)
  .use(xAmzTargetSagemakerListapps)
  .use(xAmzTargetSagemakerListartifacts)
  .use(xAmzTargetSagemakerListassociations)
  .use(xAmzTargetSagemakerListautomljobs)
  .use(xAmzTargetSagemakerListcandidatesforautomljob)
  .use(xAmzTargetSagemakerListcoderepositories)
  .use(xAmzTargetSagemakerListcompilationjobs)
  .use(xAmzTargetSagemakerListcontexts)
  .use(xAmzTargetSagemakerListdataqualityjobdefinitions)
  .use(xAmzTargetSagemakerListdevicefleets)
  .use(xAmzTargetSagemakerListdevices)
  .use(xAmzTargetSagemakerListdomains)
  .use(xAmzTargetSagemakerListedgedeploymentplans)
  .use(xAmzTargetSagemakerListedgepackagingjobs)
  .use(xAmzTargetSagemakerListendpointconfigs)
  .use(xAmzTargetSagemakerListendpoints)
  .use(xAmzTargetSagemakerListexperiments)
  .use(xAmzTargetSagemakerListfeaturegroups)
  .use(xAmzTargetSagemakerListflowdefinitions)
  .use(xAmzTargetSagemakerListhubcontentversions)
  .use(xAmzTargetSagemakerListhubcontents)
  .use(xAmzTargetSagemakerListhubs)
  .use(xAmzTargetSagemakerListhumantaskuis)
  .use(xAmzTargetSagemakerListhyperparametertuningjobs)
  .use(xAmzTargetSagemakerListimageversions)
  .use(xAmzTargetSagemakerListimages)
  .use(xAmzTargetSagemakerListinferenceexperiments)
  .use(xAmzTargetSagemakerListinferencerecommendationsjobsteps)
  .use(xAmzTargetSagemakerListinferencerecommendationsjobs)
  .use(xAmzTargetSagemakerListlabelingjobs)
  .use(xAmzTargetSagemakerListlabelingjobsforworkteam)
  .use(xAmzTargetSagemakerListlineagegroups)
  .use(xAmzTargetSagemakerListmodelbiasjobdefinitions)
  .use(xAmzTargetSagemakerListmodelcardexportjobs)
  .use(xAmzTargetSagemakerListmodelcardversions)
  .use(xAmzTargetSagemakerListmodelcards)
  .use(xAmzTargetSagemakerListmodelexplainabilityjobdefinitions)
  .use(xAmzTargetSagemakerListmodelmetadata)
  .use(xAmzTargetSagemakerListmodelpackagegroups)
  .use(xAmzTargetSagemakerListmodelpackages)
  .use(xAmzTargetSagemakerListmodelqualityjobdefinitions)
  .use(xAmzTargetSagemakerListmodels)
  .use(xAmzTargetSagemakerListmonitoringalerthistory)
  .use(xAmzTargetSagemakerListmonitoringalerts)
  .use(xAmzTargetSagemakerListmonitoringexecutions)
  .use(xAmzTargetSagemakerListmonitoringschedules)
  .use(xAmzTargetSagemakerListnotebookinstancelifecycleconfigs)
  .use(xAmzTargetSagemakerListnotebookinstances)
  .use(xAmzTargetSagemakerListpipelineexecutionsteps)
  .use(xAmzTargetSagemakerListpipelineexecutions)
  .use(xAmzTargetSagemakerListpipelineparametersforexecution)
  .use(xAmzTargetSagemakerListpipelines)
  .use(xAmzTargetSagemakerListprocessingjobs)
  .use(xAmzTargetSagemakerListprojects)
  .use(xAmzTargetSagemakerListspaces)
  .use(xAmzTargetSagemakerListstagedevices)
  .use(xAmzTargetSagemakerListstudiolifecycleconfigs)
  .use(xAmzTargetSagemakerListsubscribedworkteams)
  .use(xAmzTargetSagemakerListtags)
  .use(xAmzTargetSagemakerListtrainingjobs)
  .use(xAmzTargetSagemakerListtrainingjobsforhyperparametertuningjob)
  .use(xAmzTargetSagemakerListtransformjobs)
  .use(xAmzTargetSagemakerListtrialcomponents)
  .use(xAmzTargetSagemakerListtrials)
  .use(xAmzTargetSagemakerListuserprofiles)
  .use(xAmzTargetSagemakerListworkforces)
  .use(xAmzTargetSagemakerListworkteams)
  .use(xAmzTargetSagemakerPutmodelpackagegrouppolicy)
  .use(xAmzTargetSagemakerQuerylineage)
  .use(xAmzTargetSagemakerRegisterdevices)
  .use(xAmzTargetSagemakerRenderuitemplate)
  .use(xAmzTargetSagemakerRetrypipelineexecution)
  .use(xAmzTargetSagemakerSearch)
  .use(xAmzTargetSagemakerSendpipelineexecutionstepfailure)
  .use(xAmzTargetSagemakerSendpipelineexecutionstepsuccess)
  .use(xAmzTargetSagemakerStartedgedeploymentstage)
  .use(xAmzTargetSagemakerStartinferenceexperiment)
  .use(xAmzTargetSagemakerStartmonitoringschedule)
  .use(xAmzTargetSagemakerStartnotebookinstance)
  .use(xAmzTargetSagemakerStartpipelineexecution)
  .use(xAmzTargetSagemakerStopautomljob)
  .use(xAmzTargetSagemakerStopcompilationjob)
  .use(xAmzTargetSagemakerStopedgedeploymentstage)
  .use(xAmzTargetSagemakerStopedgepackagingjob)
  .use(xAmzTargetSagemakerStophyperparametertuningjob)
  .use(xAmzTargetSagemakerStopinferenceexperiment)
  .use(xAmzTargetSagemakerStopinferencerecommendationsjob)
  .use(xAmzTargetSagemakerStoplabelingjob)
  .use(xAmzTargetSagemakerStopmonitoringschedule)
  .use(xAmzTargetSagemakerStopnotebookinstance)
  .use(xAmzTargetSagemakerStoppipelineexecution)
  .use(xAmzTargetSagemakerStopprocessingjob)
  .use(xAmzTargetSagemakerStoptrainingjob)
  .use(xAmzTargetSagemakerStoptransformjob)
  .use(xAmzTargetSagemakerUpdateaction)
  .use(xAmzTargetSagemakerUpdateappimageconfig)
  .use(xAmzTargetSagemakerUpdateartifact)
  .use(xAmzTargetSagemakerUpdatecoderepository)
  .use(xAmzTargetSagemakerUpdatecontext)
  .use(xAmzTargetSagemakerUpdatedevicefleet)
  .use(xAmzTargetSagemakerUpdatedevices)
  .use(xAmzTargetSagemakerUpdatedomain)
  .use(xAmzTargetSagemakerUpdateendpoint)
  .use(xAmzTargetSagemakerUpdateendpointweightsandcapacities)
  .use(xAmzTargetSagemakerUpdateexperiment)
  .use(xAmzTargetSagemakerUpdatefeaturegroup)
  .use(xAmzTargetSagemakerUpdatefeaturemetadata)
  .use(xAmzTargetSagemakerUpdatehub)
  .use(xAmzTargetSagemakerUpdateimage)
  .use(xAmzTargetSagemakerUpdateimageversion)
  .use(xAmzTargetSagemakerUpdateinferenceexperiment)
  .use(xAmzTargetSagemakerUpdatemodelcard)
  .use(xAmzTargetSagemakerUpdatemodelpackage)
  .use(xAmzTargetSagemakerUpdatemonitoringalert)
  .use(xAmzTargetSagemakerUpdatemonitoringschedule)
  .use(xAmzTargetSagemakerUpdatenotebookinstance)
  .use(xAmzTargetSagemakerUpdatenotebookinstancelifecycleconfig)
  .use(xAmzTargetSagemakerUpdatepipeline)
  .use(xAmzTargetSagemakerUpdatepipelineexecution)
  .use(xAmzTargetSagemakerUpdateproject)
  .use(xAmzTargetSagemakerUpdatespace)
  .use(xAmzTargetSagemakerUpdatetrainingjob)
  .use(xAmzTargetSagemakerUpdatetrial)
  .use(xAmzTargetSagemakerUpdatetrialcomponent)
  .use(xAmzTargetSagemakerUpdateuserprofile)
  .use(xAmzTargetSagemakerUpdateworkforce)
  .use(xAmzTargetSagemakerUpdateworkteam)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
