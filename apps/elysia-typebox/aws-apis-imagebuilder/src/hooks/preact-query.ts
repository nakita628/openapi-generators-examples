import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getCancelImageCreationKey() {
  return ['CancelImageCreation'] as const
}

export function getCreateComponentKey() {
  return ['CreateComponent'] as const
}

export function getCreateContainerRecipeKey() {
  return ['CreateContainerRecipe'] as const
}

export function getCreateDistributionConfigurationKey() {
  return ['CreateDistributionConfiguration'] as const
}

export function getCreateImageKey() {
  return ['CreateImage'] as const
}

export function getCreateImagePipelineKey() {
  return ['CreateImagePipeline'] as const
}

export function getCreateImageRecipeKey() {
  return ['CreateImageRecipe'] as const
}

export function getCreateInfrastructureConfigurationKey() {
  return ['CreateInfrastructureConfiguration'] as const
}

export function getDeleteComponentComponentBuildVersionArnKey() {
  return ['DeleteComponent#componentBuildVersionArn'] as const
}

export function getDeleteContainerRecipeContainerRecipeArnKey() {
  return ['DeleteContainerRecipe#containerRecipeArn'] as const
}

export function getDeleteDistributionConfigurationDistributionConfigurationArnKey() {
  return ['DeleteDistributionConfiguration#distributionConfigurationArn'] as const
}

export function getDeleteImageImageBuildVersionArnKey() {
  return ['DeleteImage#imageBuildVersionArn'] as const
}

export function getDeleteImagePipelineImagePipelineArnKey() {
  return ['DeleteImagePipeline#imagePipelineArn'] as const
}

export function getDeleteImageRecipeImageRecipeArnKey() {
  return ['DeleteImageRecipe#imageRecipeArn'] as const
}

export function getDeleteInfrastructureConfigurationInfrastructureConfigurationArnKey() {
  return ['DeleteInfrastructureConfiguration#infrastructureConfigurationArn'] as const
}

export function getGetComponentComponentBuildVersionArnKey() {
  return ['GetComponent#componentBuildVersionArn'] as const
}

export function getGetComponentPolicyComponentArnKey() {
  return ['GetComponentPolicy#componentArn'] as const
}

export function getGetContainerRecipeContainerRecipeArnKey() {
  return ['GetContainerRecipe#containerRecipeArn'] as const
}

export function getGetContainerRecipePolicyContainerRecipeArnKey() {
  return ['GetContainerRecipePolicy#containerRecipeArn'] as const
}

export function getGetDistributionConfigurationDistributionConfigurationArnKey() {
  return ['GetDistributionConfiguration#distributionConfigurationArn'] as const
}

export function getGetImageImageBuildVersionArnKey() {
  return ['GetImage#imageBuildVersionArn'] as const
}

export function getGetImagePipelineImagePipelineArnKey() {
  return ['GetImagePipeline#imagePipelineArn'] as const
}

export function getGetImagePolicyImageArnKey() {
  return ['GetImagePolicy#imageArn'] as const
}

export function getGetImageRecipeImageRecipeArnKey() {
  return ['GetImageRecipe#imageRecipeArn'] as const
}

export function getGetImageRecipePolicyImageRecipeArnKey() {
  return ['GetImageRecipePolicy#imageRecipeArn'] as const
}

export function getGetInfrastructureConfigurationInfrastructureConfigurationArnKey() {
  return ['GetInfrastructureConfiguration#infrastructureConfigurationArn'] as const
}

export function getGetWorkflowExecutionWorkflowExecutionIdKey() {
  return ['GetWorkflowExecution#workflowExecutionId'] as const
}

export function getGetWorkflowStepExecutionStepExecutionIdKey() {
  return ['GetWorkflowStepExecution#stepExecutionId'] as const
}

export function getImportComponentKey() {
  return ['ImportComponent'] as const
}

export function getImportVmImageKey() {
  return ['ImportVmImage'] as const
}

export function getListComponentBuildVersionsKey() {
  return ['ListComponentBuildVersions'] as const
}

export function getListComponentsKey() {
  return ['ListComponents'] as const
}

export function getListContainerRecipesKey() {
  return ['ListContainerRecipes'] as const
}

export function getListDistributionConfigurationsKey() {
  return ['ListDistributionConfigurations'] as const
}

export function getListImageBuildVersionsKey() {
  return ['ListImageBuildVersions'] as const
}

export function getListImagePackagesKey() {
  return ['ListImagePackages'] as const
}

export function getListImagePipelineImagesKey() {
  return ['ListImagePipelineImages'] as const
}

export function getListImagePipelinesKey() {
  return ['ListImagePipelines'] as const
}

export function getListImageRecipesKey() {
  return ['ListImageRecipes'] as const
}

export function getListImageScanFindingAggregationsKey() {
  return ['ListImageScanFindingAggregations'] as const
}

export function getListImageScanFindingsKey() {
  return ['ListImageScanFindings'] as const
}

export function getListImagesKey() {
  return ['ListImages'] as const
}

export function getListInfrastructureConfigurationsKey() {
  return ['ListInfrastructureConfigurations'] as const
}

export function getListWorkflowExecutionsKey() {
  return ['ListWorkflowExecutions'] as const
}

export function getListWorkflowStepExecutionsKey() {
  return ['ListWorkflowStepExecutions'] as const
}

export function getPutComponentPolicyKey() {
  return ['PutComponentPolicy'] as const
}

export function getPutContainerRecipePolicyKey() {
  return ['PutContainerRecipePolicy'] as const
}

export function getPutImagePolicyKey() {
  return ['PutImagePolicy'] as const
}

export function getPutImageRecipePolicyKey() {
  return ['PutImageRecipePolicy'] as const
}

export function getStartImagePipelineExecutionKey() {
  return ['StartImagePipelineExecution'] as const
}

export function getUpdateDistributionConfigurationKey() {
  return ['UpdateDistributionConfiguration'] as const
}

export function getUpdateImagePipelineKey() {
  return ['UpdateImagePipeline'] as const
}

export function getUpdateInfrastructureConfigurationKey() {
  return ['UpdateInfrastructureConfiguration'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPutCancelImageCreationMutationKey() {
  return ['CancelImageCreation', '/CancelImageCreation', 'PUT'] as const
}

export function getPutCancelImageCreationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CancelImageCreation.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CancelImageCreation.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CancelImageCreation.put>[0]
      options?: Parameters<typeof client.CancelImageCreation.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCancelImageCreationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CancelImageCreation.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCancelImageCreation<
  TError = Exclude<Awaited<ReturnType<typeof client.CancelImageCreation.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.CancelImageCreation.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.CancelImageCreation.put>[0]
          options?: Parameters<typeof client.CancelImageCreation.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCancelImageCreationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCreateComponentMutationKey() {
  return ['CreateComponent', '/CreateComponent', 'PUT'] as const
}

export function getPutCreateComponentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateComponent.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateComponent.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateComponent.put>[0]
      options?: Parameters<typeof client.CreateComponent.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCreateComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateComponent.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCreateComponent<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateComponent.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.CreateComponent.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.CreateComponent.put>[0]
          options?: Parameters<typeof client.CreateComponent.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCreateComponentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCreateContainerRecipeMutationKey() {
  return ['CreateContainerRecipe', '/CreateContainerRecipe', 'PUT'] as const
}

export function getPutCreateContainerRecipeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateContainerRecipe.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateContainerRecipe.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateContainerRecipe.put>[0]
      options?: Parameters<typeof client.CreateContainerRecipe.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCreateContainerRecipeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateContainerRecipe.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCreateContainerRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateContainerRecipe.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.CreateContainerRecipe.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.CreateContainerRecipe.put>[0]
          options?: Parameters<typeof client.CreateContainerRecipe.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCreateContainerRecipeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCreateDistributionConfigurationMutationKey() {
  return ['CreateDistributionConfiguration', '/CreateDistributionConfiguration', 'PUT'] as const
}

export function getPutCreateDistributionConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CreateDistributionConfiguration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.CreateDistributionConfiguration.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.CreateDistributionConfiguration.put>[0]
      options?: Parameters<typeof client.CreateDistributionConfiguration.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCreateDistributionConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateDistributionConfiguration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCreateDistributionConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CreateDistributionConfiguration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.CreateDistributionConfiguration.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.CreateDistributionConfiguration.put>[0]
          options?: Parameters<typeof client.CreateDistributionConfiguration.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCreateDistributionConfigurationMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCreateImageMutationKey() {
  return ['CreateImage', '/CreateImage', 'PUT'] as const
}

export function getPutCreateImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateImage.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateImage.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateImage.put>[0]
      options?: Parameters<typeof client.CreateImage.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCreateImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateImage.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCreateImage<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateImage.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.CreateImage.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.CreateImage.put>[0]
          options?: Parameters<typeof client.CreateImage.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCreateImageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCreateImagePipelineMutationKey() {
  return ['CreateImagePipeline', '/CreateImagePipeline', 'PUT'] as const
}

export function getPutCreateImagePipelineMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateImagePipeline.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateImagePipeline.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateImagePipeline.put>[0]
      options?: Parameters<typeof client.CreateImagePipeline.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCreateImagePipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateImagePipeline.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCreateImagePipeline<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateImagePipeline.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.CreateImagePipeline.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.CreateImagePipeline.put>[0]
          options?: Parameters<typeof client.CreateImagePipeline.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCreateImagePipelineMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCreateImageRecipeMutationKey() {
  return ['CreateImageRecipe', '/CreateImageRecipe', 'PUT'] as const
}

export function getPutCreateImageRecipeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateImageRecipe.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CreateImageRecipe.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CreateImageRecipe.put>[0]
      options?: Parameters<typeof client.CreateImageRecipe.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCreateImageRecipeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateImageRecipe.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCreateImageRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateImageRecipe.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.CreateImageRecipe.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.CreateImageRecipe.put>[0]
          options?: Parameters<typeof client.CreateImageRecipe.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCreateImageRecipeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCreateInfrastructureConfigurationMutationKey() {
  return ['CreateInfrastructureConfiguration', '/CreateInfrastructureConfiguration', 'PUT'] as const
}

export function getPutCreateInfrastructureConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CreateInfrastructureConfiguration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.CreateInfrastructureConfiguration.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.CreateInfrastructureConfiguration.put>[0]
      options?: Parameters<typeof client.CreateInfrastructureConfiguration.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCreateInfrastructureConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CreateInfrastructureConfiguration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCreateInfrastructureConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CreateInfrastructureConfiguration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.CreateInfrastructureConfiguration.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.CreateInfrastructureConfiguration.put>[0]
          options?: Parameters<typeof client.CreateInfrastructureConfiguration.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCreateInfrastructureConfigurationMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDeleteComponentComponentBuildVersionArnMutationKey() {
  return [
    'DeleteComponent#componentBuildVersionArn',
    '/DeleteComponent#componentBuildVersionArn',
    'DELETE',
  ] as const
}

export function getDeleteDeleteComponentComponentBuildVersionArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['DeleteComponent#componentBuildVersionArn']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['DeleteComponent#componentBuildVersionArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['DeleteComponent#componentBuildVersionArn']['delete']>[0]
      options: Parameters<(typeof client)['DeleteComponent#componentBuildVersionArn']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeleteComponentComponentBuildVersionArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['DeleteComponent#componentBuildVersionArn'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeleteComponentComponentBuildVersionArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['DeleteComponent#componentBuildVersionArn']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['DeleteComponent#componentBuildVersionArn']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client)['DeleteComponent#componentBuildVersionArn']['delete']
          >[0]
          options: Parameters<
            (typeof client)['DeleteComponent#componentBuildVersionArn']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDeleteComponentComponentBuildVersionArnMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDeleteContainerRecipeContainerRecipeArnMutationKey() {
  return [
    'DeleteContainerRecipe#containerRecipeArn',
    '/DeleteContainerRecipe#containerRecipeArn',
    'DELETE',
  ] as const
}

export function getDeleteDeleteContainerRecipeContainerRecipeArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']>[0]
      options: Parameters<(typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeleteContainerRecipeContainerRecipeArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['DeleteContainerRecipe#containerRecipeArn'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeleteContainerRecipeContainerRecipeArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']
          >[0]
          options: Parameters<
            (typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDeleteContainerRecipeContainerRecipeArnMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDeleteDistributionConfigurationDistributionConfigurationArnMutationKey() {
  return [
    'DeleteDistributionConfiguration#distributionConfigurationArn',
    '/DeleteDistributionConfiguration#distributionConfigurationArn',
    'DELETE',
  ] as const
}

export function getDeleteDeleteDistributionConfigurationDistributionConfigurationArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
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
          (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
      >[0]
      options: Parameters<
        (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeleteDistributionConfigurationDistributionConfigurationArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'DeleteDistributionConfiguration#distributionConfigurationArn'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeleteDistributionConfigurationDistributionConfigurationArn<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
          >[0]
          options: Parameters<
            (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteDeleteDistributionConfigurationDistributionConfigurationArnMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDeleteImageImageBuildVersionArnMutationKey() {
  return [
    'DeleteImage#imageBuildVersionArn',
    '/DeleteImage#imageBuildVersionArn',
    'DELETE',
  ] as const
}

export function getDeleteDeleteImageImageBuildVersionArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>[0]
      options: Parameters<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeleteImageImageBuildVersionArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['DeleteImage#imageBuildVersionArn'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeleteImageImageBuildVersionArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>[0]
          options: Parameters<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDeleteImageImageBuildVersionArnMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDeleteImagePipelineImagePipelineArnMutationKey() {
  return [
    'DeleteImagePipeline#imagePipelineArn',
    '/DeleteImagePipeline#imagePipelineArn',
    'DELETE',
  ] as const
}

export function getDeleteDeleteImagePipelineImagePipelineArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>[0]
      options: Parameters<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeleteImagePipelineImagePipelineArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['DeleteImagePipeline#imagePipelineArn'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeleteImagePipelineImagePipelineArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>[0]
          options: Parameters<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDeleteImagePipelineImagePipelineArnMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDeleteImageRecipeImageRecipeArnMutationKey() {
  return [
    'DeleteImageRecipe#imageRecipeArn',
    '/DeleteImageRecipe#imageRecipeArn',
    'DELETE',
  ] as const
}

export function getDeleteDeleteImageRecipeImageRecipeArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>[0]
      options: Parameters<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeleteImageRecipeImageRecipeArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['DeleteImageRecipe#imageRecipeArn'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeleteImageRecipeImageRecipeArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>[0]
          options: Parameters<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDeleteImageRecipeImageRecipeArnMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDeleteInfrastructureConfigurationInfrastructureConfigurationArnMutationKey() {
  return [
    'DeleteInfrastructureConfiguration#infrastructureConfigurationArn',
    '/DeleteInfrastructureConfiguration#infrastructureConfigurationArn',
    'DELETE',
  ] as const
}

export function getDeleteDeleteInfrastructureConfigurationInfrastructureConfigurationArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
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
          (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
      >[0]
      options: Parameters<
        (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteDeleteInfrastructureConfigurationInfrastructureConfigurationArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'DeleteInfrastructureConfiguration#infrastructureConfigurationArn'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeleteInfrastructureConfigurationInfrastructureConfigurationArn<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
          >[0]
          options: Parameters<
            (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteDeleteInfrastructureConfigurationInfrastructureConfigurationArnMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGetComponentComponentBuildVersionArnQueryKey(
  options: Parameters<(typeof client)['GetComponent#componentBuildVersionArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetComponent#componentBuildVersionArn',
    '/GetComponent#componentBuildVersionArn',
    keyArgs,
  ] as const
}

export function getGetComponentComponentBuildVersionArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetComponent#componentBuildVersionArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetComponent#componentBuildVersionArn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['GetComponent#componentBuildVersionArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['GetComponent#componentBuildVersionArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetComponentComponentBuildVersionArnQueryKey>
  >({
    queryKey: getGetComponentComponentBuildVersionArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['GetComponent#componentBuildVersionArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetComponentComponentBuildVersionArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetComponent#componentBuildVersionArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetComponent#componentBuildVersionArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetComponent#componentBuildVersionArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetComponentComponentBuildVersionArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetComponent#componentBuildVersionArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetComponentComponentBuildVersionArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetComponentComponentBuildVersionArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetComponent#componentBuildVersionArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetComponent#componentBuildVersionArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetComponent#componentBuildVersionArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetComponentComponentBuildVersionArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetComponent#componentBuildVersionArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetComponentComponentBuildVersionArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetComponentPolicyComponentArnQueryKey(
  options: Parameters<(typeof client)['GetComponentPolicy#componentArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GetComponentPolicy#componentArn', '/GetComponentPolicy#componentArn', keyArgs] as const
}

export function getGetComponentPolicyComponentArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetComponentPolicy#componentArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetComponentPolicy#componentArn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['GetComponentPolicy#componentArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['GetComponentPolicy#componentArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetComponentPolicyComponentArnQueryKey>
  >({
    queryKey: getGetComponentPolicyComponentArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['GetComponentPolicy#componentArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetComponentPolicyComponentArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetComponentPolicy#componentArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetComponentPolicy#componentArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetComponentPolicy#componentArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetComponentPolicyComponentArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetComponentPolicy#componentArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetComponentPolicyComponentArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetComponentPolicyComponentArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetComponentPolicy#componentArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetComponentPolicy#componentArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetComponentPolicy#componentArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetComponentPolicyComponentArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetComponentPolicy#componentArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetComponentPolicyComponentArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetContainerRecipeContainerRecipeArnQueryKey(
  options: Parameters<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetContainerRecipe#containerRecipeArn',
    '/GetContainerRecipe#containerRecipeArn',
    keyArgs,
  ] as const
}

export function getGetContainerRecipeContainerRecipeArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetContainerRecipeContainerRecipeArnQueryKey>
  >({
    queryKey: getGetContainerRecipeContainerRecipeArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['GetContainerRecipe#containerRecipeArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetContainerRecipeContainerRecipeArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetContainerRecipeContainerRecipeArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetContainerRecipeContainerRecipeArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetContainerRecipeContainerRecipeArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetContainerRecipeContainerRecipeArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetContainerRecipeContainerRecipeArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetContainerRecipePolicyContainerRecipeArnQueryKey(
  options: Parameters<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetContainerRecipePolicy#containerRecipeArn',
    '/GetContainerRecipePolicy#containerRecipeArn',
    keyArgs,
  ] as const
}

export function getGetContainerRecipePolicyContainerRecipeArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetContainerRecipePolicyContainerRecipeArnQueryKey>
  >({
    queryKey: getGetContainerRecipePolicyContainerRecipeArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['GetContainerRecipePolicy#containerRecipeArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetContainerRecipePolicyContainerRecipeArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetContainerRecipePolicyContainerRecipeArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetContainerRecipePolicyContainerRecipeArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetContainerRecipePolicyContainerRecipeArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetContainerRecipePolicyContainerRecipeArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetContainerRecipePolicyContainerRecipeArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetDistributionConfigurationDistributionConfigurationArnQueryKey(
  options: Parameters<
    (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetDistributionConfiguration#distributionConfigurationArn',
    '/GetDistributionConfiguration#distributionConfigurationArn',
    keyArgs,
  ] as const
}

export function getGetDistributionConfigurationDistributionConfigurationArnQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetDistributionConfigurationDistributionConfigurationArnQueryKey>
  >({
    queryKey: getGetDistributionConfigurationDistributionConfigurationArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client[
        'GetDistributionConfiguration#distributionConfigurationArn'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGetDistributionConfigurationDistributionConfigurationArn<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetDistributionConfigurationDistributionConfigurationArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetDistributionConfigurationDistributionConfigurationArnQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetDistributionConfigurationDistributionConfigurationArn<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetDistributionConfigurationDistributionConfigurationArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetDistributionConfigurationDistributionConfigurationArnQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetImageImageBuildVersionArnQueryKey(
  options: Parameters<(typeof client)['GetImage#imageBuildVersionArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GetImage#imageBuildVersionArn', '/GetImage#imageBuildVersionArn', keyArgs] as const
}

export function getGetImageImageBuildVersionArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetImage#imageBuildVersionArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImage#imageBuildVersionArn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['GetImage#imageBuildVersionArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['GetImage#imageBuildVersionArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetImageImageBuildVersionArnQueryKey>
  >({
    queryKey: getGetImageImageBuildVersionArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['GetImage#imageBuildVersionArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetImageImageBuildVersionArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetImage#imageBuildVersionArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImage#imageBuildVersionArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetImage#imageBuildVersionArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetImageImageBuildVersionArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetImage#imageBuildVersionArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetImageImageBuildVersionArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetImageImageBuildVersionArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetImage#imageBuildVersionArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImage#imageBuildVersionArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetImage#imageBuildVersionArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetImageImageBuildVersionArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetImage#imageBuildVersionArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetImageImageBuildVersionArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetImagePipelineImagePipelineArnQueryKey(
  options: Parameters<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetImagePipeline#imagePipelineArn',
    '/GetImagePipeline#imagePipelineArn',
    keyArgs,
  ] as const
}

export function getGetImagePipelineImagePipelineArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetImagePipelineImagePipelineArnQueryKey>
  >({
    queryKey: getGetImagePipelineImagePipelineArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['GetImagePipeline#imagePipelineArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetImagePipelineImagePipelineArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetImagePipelineImagePipelineArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetImagePipelineImagePipelineArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetImagePipelineImagePipelineArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetImagePipelineImagePipelineArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetImagePipelineImagePipelineArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetImagePolicyImageArnQueryKey(
  options: Parameters<(typeof client)['GetImagePolicy#imageArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GetImagePolicy#imageArn', '/GetImagePolicy#imageArn', keyArgs] as const
}

export function getGetImagePolicyImageArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetImagePolicy#imageArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImagePolicy#imageArn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['GetImagePolicy#imageArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['GetImagePolicy#imageArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetImagePolicyImageArnQueryKey>
  >({
    queryKey: getGetImagePolicyImageArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['GetImagePolicy#imageArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetImagePolicyImageArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetImagePolicy#imageArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImagePolicy#imageArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetImagePolicy#imageArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetImagePolicyImageArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetImagePolicy#imageArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetImagePolicyImageArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetImagePolicyImageArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetImagePolicy#imageArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImagePolicy#imageArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetImagePolicy#imageArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetImagePolicyImageArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetImagePolicy#imageArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetImagePolicyImageArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetImageRecipeImageRecipeArnQueryKey(
  options: Parameters<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GetImageRecipe#imageRecipeArn', '/GetImageRecipe#imageRecipeArn', keyArgs] as const
}

export function getGetImageRecipeImageRecipeArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetImageRecipeImageRecipeArnQueryKey>
  >({
    queryKey: getGetImageRecipeImageRecipeArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['GetImageRecipe#imageRecipeArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetImageRecipeImageRecipeArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetImageRecipeImageRecipeArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetImageRecipeImageRecipeArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetImageRecipeImageRecipeArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetImageRecipeImageRecipeArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetImageRecipeImageRecipeArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetImageRecipePolicyImageRecipeArnQueryKey(
  options: Parameters<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetImageRecipePolicy#imageRecipeArn',
    '/GetImageRecipePolicy#imageRecipeArn',
    keyArgs,
  ] as const
}

export function getGetImageRecipePolicyImageRecipeArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetImageRecipePolicyImageRecipeArnQueryKey>
  >({
    queryKey: getGetImageRecipePolicyImageRecipeArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['GetImageRecipePolicy#imageRecipeArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetImageRecipePolicyImageRecipeArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetImageRecipePolicyImageRecipeArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetImageRecipePolicyImageRecipeArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetImageRecipePolicyImageRecipeArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetImageRecipePolicyImageRecipeArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetImageRecipePolicyImageRecipeArnQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetInfrastructureConfigurationInfrastructureConfigurationArnQueryKey(
  options: Parameters<
    (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetInfrastructureConfiguration#infrastructureConfigurationArn',
    '/GetInfrastructureConfiguration#infrastructureConfigurationArn',
    keyArgs,
  ] as const
}

export function getGetInfrastructureConfigurationInfrastructureConfigurationArnQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetInfrastructureConfigurationInfrastructureConfigurationArnQueryKey>
  >({
    queryKey: getGetInfrastructureConfigurationInfrastructureConfigurationArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client[
        'GetInfrastructureConfiguration#infrastructureConfigurationArn'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGetInfrastructureConfigurationInfrastructureConfigurationArn<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetInfrastructureConfigurationInfrastructureConfigurationArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetInfrastructureConfigurationInfrastructureConfigurationArnQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetInfrastructureConfigurationInfrastructureConfigurationArn<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetInfrastructureConfigurationInfrastructureConfigurationArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetInfrastructureConfigurationInfrastructureConfigurationArnQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetWorkflowExecutionWorkflowExecutionIdQueryKey(
  options: Parameters<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetWorkflowExecution#workflowExecutionId',
    '/GetWorkflowExecution#workflowExecutionId',
    keyArgs,
  ] as const
}

export function getGetWorkflowExecutionWorkflowExecutionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetWorkflowExecutionWorkflowExecutionIdQueryKey>
  >({
    queryKey: getGetWorkflowExecutionWorkflowExecutionIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['GetWorkflowExecution#workflowExecutionId'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetWorkflowExecutionWorkflowExecutionId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetWorkflowExecutionWorkflowExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetWorkflowExecutionWorkflowExecutionIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetWorkflowExecutionWorkflowExecutionId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetWorkflowExecutionWorkflowExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetWorkflowExecutionWorkflowExecutionIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGetWorkflowStepExecutionStepExecutionIdQueryKey(
  options: Parameters<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetWorkflowStepExecution#stepExecutionId',
    '/GetWorkflowStepExecution#stepExecutionId',
    keyArgs,
  ] as const
}

export function getGetWorkflowStepExecutionStepExecutionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetWorkflowStepExecutionStepExecutionIdQueryKey>
  >({
    queryKey: getGetWorkflowStepExecutionStepExecutionIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['GetWorkflowStepExecution#stepExecutionId'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetWorkflowStepExecutionStepExecutionId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetWorkflowStepExecutionStepExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGetWorkflowStepExecutionStepExecutionIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGetWorkflowStepExecutionStepExecutionId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetWorkflowStepExecutionStepExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGetWorkflowStepExecutionStepExecutionIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutImportComponentMutationKey() {
  return ['ImportComponent', '/ImportComponent', 'PUT'] as const
}

export function getPutImportComponentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ImportComponent.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ImportComponent.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ImportComponent.put>[0]
      options?: Parameters<typeof client.ImportComponent.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutImportComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ImportComponent.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutImportComponent<
  TError = Exclude<Awaited<ReturnType<typeof client.ImportComponent.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ImportComponent.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ImportComponent.put>[0]
          options?: Parameters<typeof client.ImportComponent.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutImportComponentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutImportVmImageMutationKey() {
  return ['ImportVmImage', '/ImportVmImage', 'PUT'] as const
}

export function getPutImportVmImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ImportVmImage.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ImportVmImage.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ImportVmImage.put>[0]
      options?: Parameters<typeof client.ImportVmImage.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutImportVmImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ImportVmImage.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutImportVmImage<
  TError = Exclude<Awaited<ReturnType<typeof client.ImportVmImage.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ImportVmImage.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ImportVmImage.put>[0]
          options?: Parameters<typeof client.ImportVmImage.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutImportVmImageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListComponentBuildVersionsMutationKey() {
  return ['ListComponentBuildVersions', '/ListComponentBuildVersions', 'POST'] as const
}

export function getPostListComponentBuildVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListComponentBuildVersions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ListComponentBuildVersions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ListComponentBuildVersions.post>[0]
      options?: Parameters<typeof client.ListComponentBuildVersions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListComponentBuildVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListComponentBuildVersions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListComponentBuildVersions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListComponentBuildVersions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.ListComponentBuildVersions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.ListComponentBuildVersions.post>[0]
          options?: Parameters<typeof client.ListComponentBuildVersions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListComponentBuildVersionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListComponentsMutationKey() {
  return ['ListComponents', '/ListComponents', 'POST'] as const
}

export function getPostListComponentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListComponents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListComponents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListComponents.post>[0]
      options?: Parameters<typeof client.ListComponents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListComponentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListComponents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListComponents<
  TError = Exclude<Awaited<ReturnType<typeof client.ListComponents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ListComponents.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ListComponents.post>[0]
          options?: Parameters<typeof client.ListComponents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListComponentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListContainerRecipesMutationKey() {
  return ['ListContainerRecipes', '/ListContainerRecipes', 'POST'] as const
}

export function getPostListContainerRecipesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListContainerRecipes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListContainerRecipes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListContainerRecipes.post>[0]
      options?: Parameters<typeof client.ListContainerRecipes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListContainerRecipesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListContainerRecipes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListContainerRecipes<
  TError = Exclude<Awaited<ReturnType<typeof client.ListContainerRecipes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.ListContainerRecipes.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.ListContainerRecipes.post>[0]
          options?: Parameters<typeof client.ListContainerRecipes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListContainerRecipesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListDistributionConfigurationsMutationKey() {
  return ['ListDistributionConfigurations', '/ListDistributionConfigurations', 'POST'] as const
}

export function getPostListDistributionConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListDistributionConfigurations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ListDistributionConfigurations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ListDistributionConfigurations.post>[0]
      options?: Parameters<typeof client.ListDistributionConfigurations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListDistributionConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListDistributionConfigurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListDistributionConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListDistributionConfigurations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.ListDistributionConfigurations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.ListDistributionConfigurations.post>[0]
          options?: Parameters<typeof client.ListDistributionConfigurations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListDistributionConfigurationsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListImageBuildVersionsMutationKey() {
  return ['ListImageBuildVersions', '/ListImageBuildVersions', 'POST'] as const
}

export function getPostListImageBuildVersionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImageBuildVersions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ListImageBuildVersions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ListImageBuildVersions.post>[0]
      options?: Parameters<typeof client.ListImageBuildVersions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListImageBuildVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListImageBuildVersions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListImageBuildVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImageBuildVersions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.ListImageBuildVersions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.ListImageBuildVersions.post>[0]
          options?: Parameters<typeof client.ListImageBuildVersions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListImageBuildVersionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListImagePackagesMutationKey() {
  return ['ListImagePackages', '/ListImagePackages', 'POST'] as const
}

export function getPostListImagePackagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImagePackages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListImagePackages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListImagePackages.post>[0]
      options?: Parameters<typeof client.ListImagePackages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListImagePackagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListImagePackages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListImagePackages<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImagePackages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ListImagePackages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ListImagePackages.post>[0]
          options?: Parameters<typeof client.ListImagePackages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListImagePackagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListImagePipelineImagesMutationKey() {
  return ['ListImagePipelineImages', '/ListImagePipelineImages', 'POST'] as const
}

export function getPostListImagePipelineImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImagePipelineImages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ListImagePipelineImages.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ListImagePipelineImages.post>[0]
      options?: Parameters<typeof client.ListImagePipelineImages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListImagePipelineImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListImagePipelineImages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListImagePipelineImages<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImagePipelineImages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.ListImagePipelineImages.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.ListImagePipelineImages.post>[0]
          options?: Parameters<typeof client.ListImagePipelineImages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListImagePipelineImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListImagePipelinesMutationKey() {
  return ['ListImagePipelines', '/ListImagePipelines', 'POST'] as const
}

export function getPostListImagePipelinesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImagePipelines.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListImagePipelines.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListImagePipelines.post>[0]
      options?: Parameters<typeof client.ListImagePipelines.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListImagePipelinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListImagePipelines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListImagePipelines<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImagePipelines.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.ListImagePipelines.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.ListImagePipelines.post>[0]
          options?: Parameters<typeof client.ListImagePipelines.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListImagePipelinesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListImageRecipesMutationKey() {
  return ['ListImageRecipes', '/ListImageRecipes', 'POST'] as const
}

export function getPostListImageRecipesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImageRecipes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListImageRecipes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListImageRecipes.post>[0]
      options?: Parameters<typeof client.ListImageRecipes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListImageRecipesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListImageRecipes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListImageRecipes<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImageRecipes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ListImageRecipes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ListImageRecipes.post>[0]
          options?: Parameters<typeof client.ListImageRecipes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListImageRecipesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListImageScanFindingAggregationsMutationKey() {
  return ['ListImageScanFindingAggregations', '/ListImageScanFindingAggregations', 'POST'] as const
}

export function getPostListImageScanFindingAggregationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListImageScanFindingAggregations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ListImageScanFindingAggregations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ListImageScanFindingAggregations.post>[0]
      options?: Parameters<typeof client.ListImageScanFindingAggregations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListImageScanFindingAggregationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListImageScanFindingAggregations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListImageScanFindingAggregations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListImageScanFindingAggregations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.ListImageScanFindingAggregations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.ListImageScanFindingAggregations.post>[0]
          options?: Parameters<typeof client.ListImageScanFindingAggregations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListImageScanFindingAggregationsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListImageScanFindingsMutationKey() {
  return ['ListImageScanFindings', '/ListImageScanFindings', 'POST'] as const
}

export function getPostListImageScanFindingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImageScanFindings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListImageScanFindings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListImageScanFindings.post>[0]
      options?: Parameters<typeof client.ListImageScanFindings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListImageScanFindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListImageScanFindings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListImageScanFindings<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImageScanFindings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.ListImageScanFindings.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.ListImageScanFindings.post>[0]
          options?: Parameters<typeof client.ListImageScanFindings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListImageScanFindingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListImagesMutationKey() {
  return ['ListImages', '/ListImages', 'POST'] as const
}

export function getPostListImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ListImages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ListImages.post>[0]
      options?: Parameters<typeof client.ListImages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListImages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListImages<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ListImages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ListImages.post>[0]
          options?: Parameters<typeof client.ListImages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListInfrastructureConfigurationsMutationKey() {
  return ['ListInfrastructureConfigurations', '/ListInfrastructureConfigurations', 'POST'] as const
}

export function getPostListInfrastructureConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListInfrastructureConfigurations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ListInfrastructureConfigurations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ListInfrastructureConfigurations.post>[0]
      options?: Parameters<typeof client.ListInfrastructureConfigurations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListInfrastructureConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListInfrastructureConfigurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListInfrastructureConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListInfrastructureConfigurations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.ListInfrastructureConfigurations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.ListInfrastructureConfigurations.post>[0]
          options?: Parameters<typeof client.ListInfrastructureConfigurations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListInfrastructureConfigurationsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListWorkflowExecutionsMutationKey() {
  return ['ListWorkflowExecutions', '/ListWorkflowExecutions', 'POST'] as const
}

export function getPostListWorkflowExecutionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListWorkflowExecutions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ListWorkflowExecutions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ListWorkflowExecutions.post>[0]
      options?: Parameters<typeof client.ListWorkflowExecutions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListWorkflowExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListWorkflowExecutions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListWorkflowExecutions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListWorkflowExecutions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.ListWorkflowExecutions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.ListWorkflowExecutions.post>[0]
          options?: Parameters<typeof client.ListWorkflowExecutions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListWorkflowExecutionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListWorkflowStepExecutionsMutationKey() {
  return ['ListWorkflowStepExecutions', '/ListWorkflowStepExecutions', 'POST'] as const
}

export function getPostListWorkflowStepExecutionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListWorkflowStepExecutions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ListWorkflowStepExecutions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ListWorkflowStepExecutions.post>[0]
      options?: Parameters<typeof client.ListWorkflowStepExecutions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListWorkflowStepExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ListWorkflowStepExecutions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListWorkflowStepExecutions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListWorkflowStepExecutions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.ListWorkflowStepExecutions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.ListWorkflowStepExecutions.post>[0]
          options?: Parameters<typeof client.ListWorkflowStepExecutions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListWorkflowStepExecutionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutPutComponentPolicyMutationKey() {
  return ['PutComponentPolicy', '/PutComponentPolicy', 'PUT'] as const
}

export function getPutPutComponentPolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PutComponentPolicy.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PutComponentPolicy.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PutComponentPolicy.put>[0]
      options?: Parameters<typeof client.PutComponentPolicy.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPutComponentPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PutComponentPolicy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPutComponentPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.PutComponentPolicy.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.PutComponentPolicy.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.PutComponentPolicy.put>[0]
          options?: Parameters<typeof client.PutComponentPolicy.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPutComponentPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutPutContainerRecipePolicyMutationKey() {
  return ['PutContainerRecipePolicy', '/PutContainerRecipePolicy', 'PUT'] as const
}

export function getPutPutContainerRecipePolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PutContainerRecipePolicy.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.PutContainerRecipePolicy.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.PutContainerRecipePolicy.put>[0]
      options?: Parameters<typeof client.PutContainerRecipePolicy.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPutContainerRecipePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PutContainerRecipePolicy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPutContainerRecipePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.PutContainerRecipePolicy.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.PutContainerRecipePolicy.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.PutContainerRecipePolicy.put>[0]
          options?: Parameters<typeof client.PutContainerRecipePolicy.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPutContainerRecipePolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutPutImagePolicyMutationKey() {
  return ['PutImagePolicy', '/PutImagePolicy', 'PUT'] as const
}

export function getPutPutImagePolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PutImagePolicy.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PutImagePolicy.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PutImagePolicy.put>[0]
      options?: Parameters<typeof client.PutImagePolicy.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPutImagePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PutImagePolicy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPutImagePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.PutImagePolicy.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.PutImagePolicy.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.PutImagePolicy.put>[0]
          options?: Parameters<typeof client.PutImagePolicy.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPutImagePolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutPutImageRecipePolicyMutationKey() {
  return ['PutImageRecipePolicy', '/PutImageRecipePolicy', 'PUT'] as const
}

export function getPutPutImageRecipePolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PutImageRecipePolicy.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PutImageRecipePolicy.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PutImageRecipePolicy.put>[0]
      options?: Parameters<typeof client.PutImageRecipePolicy.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPutImageRecipePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PutImageRecipePolicy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPutImageRecipePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.PutImageRecipePolicy.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.PutImageRecipePolicy.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.PutImageRecipePolicy.put>[0]
          options?: Parameters<typeof client.PutImageRecipePolicy.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPutImageRecipePolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutStartImagePipelineExecutionMutationKey() {
  return ['StartImagePipelineExecution', '/StartImagePipelineExecution', 'PUT'] as const
}

export function getPutStartImagePipelineExecutionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.StartImagePipelineExecution.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.StartImagePipelineExecution.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.StartImagePipelineExecution.put>[0]
      options?: Parameters<typeof client.StartImagePipelineExecution.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStartImagePipelineExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.StartImagePipelineExecution.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStartImagePipelineExecution<
  TError = Exclude<
    Awaited<ReturnType<typeof client.StartImagePipelineExecution.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.StartImagePipelineExecution.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.StartImagePipelineExecution.put>[0]
          options?: Parameters<typeof client.StartImagePipelineExecution.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutStartImagePipelineExecutionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUpdateDistributionConfigurationMutationKey() {
  return ['UpdateDistributionConfiguration', '/UpdateDistributionConfiguration', 'PUT'] as const
}

export function getPutUpdateDistributionConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateDistributionConfiguration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.UpdateDistributionConfiguration.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateDistributionConfiguration.put>[0]
      options?: Parameters<typeof client.UpdateDistributionConfiguration.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUpdateDistributionConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateDistributionConfiguration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUpdateDistributionConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateDistributionConfiguration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.UpdateDistributionConfiguration.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.UpdateDistributionConfiguration.put>[0]
          options?: Parameters<typeof client.UpdateDistributionConfiguration.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUpdateDistributionConfigurationMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUpdateImagePipelineMutationKey() {
  return ['UpdateImagePipeline', '/UpdateImagePipeline', 'PUT'] as const
}

export function getPutUpdateImagePipelineMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateImagePipeline.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UpdateImagePipeline.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateImagePipeline.put>[0]
      options?: Parameters<typeof client.UpdateImagePipeline.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUpdateImagePipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateImagePipeline.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUpdateImagePipeline<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateImagePipeline.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.UpdateImagePipeline.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.UpdateImagePipeline.put>[0]
          options?: Parameters<typeof client.UpdateImagePipeline.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUpdateImagePipelineMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUpdateInfrastructureConfigurationMutationKey() {
  return ['UpdateInfrastructureConfiguration', '/UpdateInfrastructureConfiguration', 'PUT'] as const
}

export function getPutUpdateInfrastructureConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateInfrastructureConfiguration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.UpdateInfrastructureConfiguration.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateInfrastructureConfiguration.put>[0]
      options?: Parameters<typeof client.UpdateInfrastructureConfiguration.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUpdateInfrastructureConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateInfrastructureConfiguration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUpdateInfrastructureConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateInfrastructureConfiguration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.UpdateInfrastructureConfiguration.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.UpdateInfrastructureConfiguration.put>[0]
          options?: Parameters<typeof client.UpdateInfrastructureConfiguration.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUpdateInfrastructureConfigurationMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
