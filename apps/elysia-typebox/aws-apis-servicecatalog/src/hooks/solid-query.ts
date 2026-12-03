import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShareMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare',
    '/#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShareMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResourceMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource',
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceAssociateBudgetWithResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolioMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceAssociatePrincipalWithPortfolioMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolioMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceAssociateProductWithPortfolioMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifactMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceAssociateServiceActionWithProvisioningArtifactMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResourceMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource',
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifactMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceBatchAssociateServiceActionWithProvisioningArtifactMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifactMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceBatchDisassociateServiceActionFromProvisioningArtifactMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCopyProductMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCopyProductMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceCopyProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceCopyProduct<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWS242ServiceCatalogServiceCopyProductMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateConstraintMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateConstraintMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceCreateConstraintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceCreateConstraint<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceCreateConstraintMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShareMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceCreatePortfolioShareMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateProductMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateProductMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceCreateProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceCreateProduct<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceCreateProductMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlanMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlan<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlanMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifactMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceCreateProvisioningArtifactMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateServiceActionMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateServiceActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceCreateServiceActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceCreateServiceAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceCreateServiceActionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateTagOptionMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption',
    '/#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceCreateTagOptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceCreateTagOptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceCreateTagOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceCreateTagOptionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteConstraintMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteConstraintMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDeleteConstraintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDeleteConstraint<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDeleteConstraintMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShareMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShareMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProductMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProductMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDeleteProduct<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProductMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlanMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlan<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlanMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifactMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDeleteProvisioningArtifactMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteServiceActionMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteServiceActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDeleteServiceActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDeleteServiceAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDeleteServiceActionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteTagOptionMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDeleteTagOptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDeleteTagOptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDeleteTagOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDeleteTagOptionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeConstraintMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeConstraintMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDescribeConstraintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribeConstraint<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeConstraintMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatusMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatusMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatusMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatusMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioSharesMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioSharesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShares<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioSharesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribeProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdminMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdminMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdminMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdmin<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdminMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductViewMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductViewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductViewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductView<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProductViewMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlanMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlan<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlanMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifactMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningArtifactMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParametersMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParametersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParameters<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeProvisioningParametersMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeRecordMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeRecordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDescribeRecordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribeRecord<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeRecordMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParametersMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParametersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParameters<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionExecutionParametersMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeTagOptionMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDescribeTagOptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceDescribeTagOptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDescribeTagOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDescribeTagOptionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccessMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccessMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResourceMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateBudgetFromResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolioMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDisassociatePrincipalFromPortfolioMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolioMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateProductFromPortfolioMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifactMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateServiceActionFromProvisioningArtifactMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResourceMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource',
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccessMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess',
    '/#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceEnableAWSOrganizationsAccessMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlanMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlan<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlanMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceActionMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductServiceActionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatusMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus',
    '/#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatusMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputsMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs',
    '/#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceGetProvisionedProductOutputsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProductMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProductMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProductMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioSharesMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioSharesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioShares<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListAcceptedPortfolioSharesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListBudgetsForResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolioMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolioMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListLaunchPathsMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListLaunchPathsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceListLaunchPathsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListLaunchPaths<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListLaunchPathsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccessMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccessMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccessMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccessMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListPortfoliosMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListPortfoliosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceListPortfoliosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListPortfolios<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListPortfoliosMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProductMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProductMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProductMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolioMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListPrincipalsForPortfolioMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlansMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlansMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlans<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListProvisionedProductPlansMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifacts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceActionMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListProvisioningArtifactsForServiceActionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListRecordHistoryMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListRecordHistoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceListRecordHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListRecordHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListRecordHistoryMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOptionMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOptionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListServiceActionsMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListServiceActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceListServiceActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListServiceActions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListServiceActionsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifactMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifactMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProductMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProductMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProductMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListTagOptionsMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceListTagOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceListTagOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceListTagOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceListTagOptionsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResultMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult',
    '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResult<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceNotifyProvisionProductEngineWorkflowResultMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResultMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult',
    '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResult<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceNotifyTerminateProvisionedProductEngineWorkflowResultMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResultMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult',
    '/#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResult<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceNotifyUpdateProvisionedProductEngineWorkflowResultMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceProvisionProductMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceProvisionProductMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceProvisionProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceProvisionProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceProvisionProductMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShareMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare',
    '/#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShareMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProductsMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts',
    '/#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProductsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProducts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProductsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceSearchProductsMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts',
    '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceSearchProductsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceSearchProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceSearchProducts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceSearchProductsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdminMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin',
    '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdminMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdminMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdmin<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdminMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProductsMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts',
    '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProductsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProducts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProductsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProductMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProductMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProductMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateConstraintMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateConstraintMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceUpdateConstraintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceUpdateConstraint<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceUpdateConstraintMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolio<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShareMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShareMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProductMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProductMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceUpdateProduct<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProductMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProduct<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductPropertiesMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductPropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductPropertiesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifactMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifact<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceUpdateProvisioningArtifactMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateServiceActionMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateServiceActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceUpdateServiceActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceUpdateServiceAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceUpdateServiceActionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateTagOptionMutationKey() {
  return [
    '#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption',
    '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWS242ServiceCatalogServiceUpdateTagOptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWS242ServiceCatalogServiceUpdateTagOptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWS242ServiceCatalogServiceUpdateTagOption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWS242ServiceCatalogServiceUpdateTagOptionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
