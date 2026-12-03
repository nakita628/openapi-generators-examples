import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShareKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResourceKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolioKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolioKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifactKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact',
  ] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResourceKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifactKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact',
  ] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifactKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact',
  ] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceCopyProductKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceCreateConstraintKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShareKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceCreateProductKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlanKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifactKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceCreateServiceActionKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceCreateTagOptionKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDeleteConstraintKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShareKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDeleteProductKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlanKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifactKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDeleteServiceActionKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDeleteTagOptionKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribeConstraintKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatusKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatusKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioSharesKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribeProductKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdminKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribeProductViewKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlanKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifactKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParametersKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribeRecordKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParametersKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters',
  ] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDescribeTagOptionKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccessKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResourceKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolioKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolioKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifactKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact',
  ] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResourceKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccessKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlanKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceActionKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction',
  ] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatusKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputsKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProductKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioSharesKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResourceKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolioKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListLaunchPathsKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccessKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccessKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListPortfoliosKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProductKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolioKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlansKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceActionKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction',
  ] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListRecordHistoryKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOptionKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListServiceActionsKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifactKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact',
  ] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProductKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct',
  ] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceListTagOptionsKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResultKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult',
  ] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResultKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult',
  ] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResultKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult',
  ] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceProvisionProductKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShareKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProductsKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceSearchProductsKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdminKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProductsKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProductKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceUpdateConstraintKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShareKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceUpdateProductKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductPropertiesKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifactKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceUpdateServiceActionKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction'] as const
}

export function getXAmzTargetAWS242ServiceCatalogServiceUpdateTagOptionKey() {
  return ['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption'] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShareKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare',
    '/#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResourceKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource',
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolioKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolioKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifactKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResourceKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource',
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifactKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifactKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCopyProductKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceCopyProduct<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceCopyProductKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateConstraintKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceCreateConstraint<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceCreateConstraintKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShareKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateProductKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceCreateProduct<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceCreateProductKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlanKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlan<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifactKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateServiceActionKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceCreateServiceAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceCreateServiceActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateTagOptionKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceCreateTagOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceCreateTagOptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteConstraintKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDeleteConstraint<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDeleteConstraintKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShareKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProductKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDeleteProduct<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProductKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlanKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlan<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifactKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteServiceActionKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDeleteServiceAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDeleteServiceActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteTagOptionKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDeleteTagOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDeleteTagOptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeConstraintKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribeConstraint<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDescribeConstraintKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatusKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatusKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioSharesKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShares<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioSharesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribeProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdminKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdmin<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdminKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductViewKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribeProductView<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductViewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlanKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlan<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifactKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParametersKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParameters<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParametersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeRecordKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribeRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDescribeRecordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParametersKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParameters<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParametersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeTagOptionKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDescribeTagOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDescribeTagOptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccessKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResourceKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolioKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolioKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifactKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResourceKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccessKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess',
    '/#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlanKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlan<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceActionKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatusKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus',
    '/#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputsKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs',
    '/#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProductKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProductKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioSharesKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioShares<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioSharesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResourceKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolioKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListLaunchPathsKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListLaunchPaths<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceListLaunchPathsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccessKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccessKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListPortfoliosKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListPortfolios<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceListPortfoliosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProductKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProductKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolioKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlansKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlans<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifacts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceActionKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListRecordHistoryKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListRecordHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceListRecordHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOptionKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListServiceActionsKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListServiceActions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceListServiceActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifactKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProductKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProductKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListTagOptionsKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceListTagOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceListTagOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResultKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult',
    '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResult<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResultKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult',
    '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResult<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResultKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult',
    '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResult<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceProvisionProductKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceProvisionProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceProvisionProductKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShareKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare',
    '/#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProductsKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProducts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceSearchProductsKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts',
    '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceSearchProducts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceSearchProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdminKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin',
    '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdmin<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdminKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProductsKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts',
    '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProducts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProductKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProductKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateConstraintKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceUpdateConstraint<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceUpdateConstraintKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShareKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProductKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceUpdateProduct<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProductKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductPropertiesKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductPropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifactKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateServiceActionKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceUpdateServiceAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceUpdateServiceActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateTagOptionKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWS242ServiceCatalogServiceUpdateTagOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWS242ServiceCatalogServiceUpdateTagOptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
