import { initTRPC } from '@trpc/server'
import { XAmzTargetEC2WindowsBarleyServiceCreateApplicationRouter } from './x-amz-target-ec2-windows-barley-service-create-application'
import { XAmzTargetEC2WindowsBarleyServiceCreateComponentRouter } from './x-amz-target-ec2-windows-barley-service-create-component'
import { XAmzTargetEC2WindowsBarleyServiceCreateLogPatternRouter } from './x-amz-target-ec2-windows-barley-service-create-log-pattern'
import { XAmzTargetEC2WindowsBarleyServiceDeleteApplicationRouter } from './x-amz-target-ec2-windows-barley-service-delete-application'
import { XAmzTargetEC2WindowsBarleyServiceDeleteComponentRouter } from './x-amz-target-ec2-windows-barley-service-delete-component'
import { XAmzTargetEC2WindowsBarleyServiceDeleteLogPatternRouter } from './x-amz-target-ec2-windows-barley-service-delete-log-pattern'
import { XAmzTargetEC2WindowsBarleyServiceDescribeApplicationRouter } from './x-amz-target-ec2-windows-barley-service-describe-application'
import { XAmzTargetEC2WindowsBarleyServiceDescribeComponentRouter } from './x-amz-target-ec2-windows-barley-service-describe-component'
import { XAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRouter } from './x-amz-target-ec2-windows-barley-service-describe-component-configuration'
import { XAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendationRouter } from './x-amz-target-ec2-windows-barley-service-describe-component-configuration-recommendation'
import { XAmzTargetEC2WindowsBarleyServiceDescribeLogPatternRouter } from './x-amz-target-ec2-windows-barley-service-describe-log-pattern'
import { XAmzTargetEC2WindowsBarleyServiceDescribeObservationRouter } from './x-amz-target-ec2-windows-barley-service-describe-observation'
import { XAmzTargetEC2WindowsBarleyServiceDescribeProblemRouter } from './x-amz-target-ec2-windows-barley-service-describe-problem'
import { XAmzTargetEC2WindowsBarleyServiceDescribeProblemObservationsRouter } from './x-amz-target-ec2-windows-barley-service-describe-problem-observations'
import { XAmzTargetEC2WindowsBarleyServiceListApplicationsRouter } from './x-amz-target-ec2-windows-barley-service-list-applications'
import { XAmzTargetEC2WindowsBarleyServiceListComponentsRouter } from './x-amz-target-ec2-windows-barley-service-list-components'
import { XAmzTargetEC2WindowsBarleyServiceListConfigurationHistoryRouter } from './x-amz-target-ec2-windows-barley-service-list-configuration-history'
import { XAmzTargetEC2WindowsBarleyServiceListLogPatternSetsRouter } from './x-amz-target-ec2-windows-barley-service-list-log-pattern-sets'
import { XAmzTargetEC2WindowsBarleyServiceListLogPatternsRouter } from './x-amz-target-ec2-windows-barley-service-list-log-patterns'
import { XAmzTargetEC2WindowsBarleyServiceListProblemsRouter } from './x-amz-target-ec2-windows-barley-service-list-problems'
import { XAmzTargetEC2WindowsBarleyServiceListTagsForResourceRouter } from './x-amz-target-ec2-windows-barley-service-list-tags-for-resource'
import { XAmzTargetEC2WindowsBarleyServiceTagResourceRouter } from './x-amz-target-ec2-windows-barley-service-tag-resource'
import { XAmzTargetEC2WindowsBarleyServiceUntagResourceRouter } from './x-amz-target-ec2-windows-barley-service-untag-resource'
import { XAmzTargetEC2WindowsBarleyServiceUpdateApplicationRouter } from './x-amz-target-ec2-windows-barley-service-update-application'
import { XAmzTargetEC2WindowsBarleyServiceUpdateComponentRouter } from './x-amz-target-ec2-windows-barley-service-update-component'
import { XAmzTargetEC2WindowsBarleyServiceUpdateComponentConfigurationRouter } from './x-amz-target-ec2-windows-barley-service-update-component-configuration'
import { XAmzTargetEC2WindowsBarleyServiceUpdateLogPatternRouter } from './x-amz-target-ec2-windows-barley-service-update-log-pattern'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetEC2WindowsBarleyServiceCreateApplication:
    XAmzTargetEC2WindowsBarleyServiceCreateApplicationRouter,
  XAmzTargetEC2WindowsBarleyServiceCreateComponent:
    XAmzTargetEC2WindowsBarleyServiceCreateComponentRouter,
  XAmzTargetEC2WindowsBarleyServiceCreateLogPattern:
    XAmzTargetEC2WindowsBarleyServiceCreateLogPatternRouter,
  XAmzTargetEC2WindowsBarleyServiceDeleteApplication:
    XAmzTargetEC2WindowsBarleyServiceDeleteApplicationRouter,
  XAmzTargetEC2WindowsBarleyServiceDeleteComponent:
    XAmzTargetEC2WindowsBarleyServiceDeleteComponentRouter,
  XAmzTargetEC2WindowsBarleyServiceDeleteLogPattern:
    XAmzTargetEC2WindowsBarleyServiceDeleteLogPatternRouter,
  XAmzTargetEC2WindowsBarleyServiceDescribeApplication:
    XAmzTargetEC2WindowsBarleyServiceDescribeApplicationRouter,
  XAmzTargetEC2WindowsBarleyServiceDescribeComponent:
    XAmzTargetEC2WindowsBarleyServiceDescribeComponentRouter,
  XAmzTargetEC2WindowsBarleyServiceDescribeComponentConfiguration:
    XAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRouter,
  XAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendation:
    XAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendationRouter,
  XAmzTargetEC2WindowsBarleyServiceDescribeLogPattern:
    XAmzTargetEC2WindowsBarleyServiceDescribeLogPatternRouter,
  XAmzTargetEC2WindowsBarleyServiceDescribeObservation:
    XAmzTargetEC2WindowsBarleyServiceDescribeObservationRouter,
  XAmzTargetEC2WindowsBarleyServiceDescribeProblem:
    XAmzTargetEC2WindowsBarleyServiceDescribeProblemRouter,
  XAmzTargetEC2WindowsBarleyServiceDescribeProblemObservations:
    XAmzTargetEC2WindowsBarleyServiceDescribeProblemObservationsRouter,
  XAmzTargetEC2WindowsBarleyServiceListApplications:
    XAmzTargetEC2WindowsBarleyServiceListApplicationsRouter,
  XAmzTargetEC2WindowsBarleyServiceListComponents:
    XAmzTargetEC2WindowsBarleyServiceListComponentsRouter,
  XAmzTargetEC2WindowsBarleyServiceListConfigurationHistory:
    XAmzTargetEC2WindowsBarleyServiceListConfigurationHistoryRouter,
  XAmzTargetEC2WindowsBarleyServiceListLogPatternSets:
    XAmzTargetEC2WindowsBarleyServiceListLogPatternSetsRouter,
  XAmzTargetEC2WindowsBarleyServiceListLogPatterns:
    XAmzTargetEC2WindowsBarleyServiceListLogPatternsRouter,
  XAmzTargetEC2WindowsBarleyServiceListProblems:
    XAmzTargetEC2WindowsBarleyServiceListProblemsRouter,
  XAmzTargetEC2WindowsBarleyServiceListTagsForResource:
    XAmzTargetEC2WindowsBarleyServiceListTagsForResourceRouter,
  XAmzTargetEC2WindowsBarleyServiceTagResource: XAmzTargetEC2WindowsBarleyServiceTagResourceRouter,
  XAmzTargetEC2WindowsBarleyServiceUntagResource:
    XAmzTargetEC2WindowsBarleyServiceUntagResourceRouter,
  XAmzTargetEC2WindowsBarleyServiceUpdateApplication:
    XAmzTargetEC2WindowsBarleyServiceUpdateApplicationRouter,
  XAmzTargetEC2WindowsBarleyServiceUpdateComponent:
    XAmzTargetEC2WindowsBarleyServiceUpdateComponentRouter,
  XAmzTargetEC2WindowsBarleyServiceUpdateComponentConfiguration:
    XAmzTargetEC2WindowsBarleyServiceUpdateComponentConfigurationRouter,
  XAmzTargetEC2WindowsBarleyServiceUpdateLogPattern:
    XAmzTargetEC2WindowsBarleyServiceUpdateLogPatternRouter,
})
