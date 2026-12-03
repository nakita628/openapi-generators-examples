import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPutCancelImageCreationKey() {
  return ['CancelImageCreation', '/CancelImageCreation', 'PUT'] as const
}

export function usePutCancelImageCreation<
  TError = Exclude<Awaited<ReturnType<typeof client.CancelImageCreation.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CancelImageCreation.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CancelImageCreation.put>[0]
      options?: Parameters<typeof client.CancelImageCreation.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCancelImageCreationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CancelImageCreation.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CancelImageCreation.put>[0]
        options?: Parameters<typeof client.CancelImageCreation.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CancelImageCreation.put>[0]
            options?: Parameters<typeof client.CancelImageCreation.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.CancelImageCreation.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCreateComponentKey() {
  return ['CreateComponent', '/CreateComponent', 'PUT'] as const
}

export function usePutCreateComponent<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateComponent.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateComponent.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateComponent.put>[0]
      options?: Parameters<typeof client.CreateComponent.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCreateComponentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreateComponent.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateComponent.put>[0]
        options?: Parameters<typeof client.CreateComponent.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateComponent.put>[0]
            options?: Parameters<typeof client.CreateComponent.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateComponent.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCreateContainerRecipeKey() {
  return ['CreateContainerRecipe', '/CreateContainerRecipe', 'PUT'] as const
}

export function usePutCreateContainerRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateContainerRecipe.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateContainerRecipe.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateContainerRecipe.put>[0]
      options?: Parameters<typeof client.CreateContainerRecipe.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCreateContainerRecipeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.CreateContainerRecipe.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateContainerRecipe.put>[0]
        options?: Parameters<typeof client.CreateContainerRecipe.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateContainerRecipe.put>[0]
            options?: Parameters<typeof client.CreateContainerRecipe.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateContainerRecipe.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCreateDistributionConfigurationKey() {
  return ['CreateDistributionConfiguration', '/CreateDistributionConfiguration', 'PUT'] as const
}

export function usePutCreateDistributionConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CreateDistributionConfiguration.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.CreateDistributionConfiguration.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateDistributionConfiguration.put>[0]
      options?: Parameters<typeof client.CreateDistributionConfiguration.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCreateDistributionConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.CreateDistributionConfiguration.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateDistributionConfiguration.put>[0]
        options?: Parameters<typeof client.CreateDistributionConfiguration.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateDistributionConfiguration.put>[0]
            options?: Parameters<typeof client.CreateDistributionConfiguration.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateDistributionConfiguration.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCreateImageKey() {
  return ['CreateImage', '/CreateImage', 'PUT'] as const
}

export function usePutCreateImage<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateImage.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateImage.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateImage.put>[0]
      options?: Parameters<typeof client.CreateImage.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCreateImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreateImage.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateImage.put>[0]
        options?: Parameters<typeof client.CreateImage.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateImage.put>[0]
            options?: Parameters<typeof client.CreateImage.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateImage.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCreateImagePipelineKey() {
  return ['CreateImagePipeline', '/CreateImagePipeline', 'PUT'] as const
}

export function usePutCreateImagePipeline<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateImagePipeline.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateImagePipeline.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateImagePipeline.put>[0]
      options?: Parameters<typeof client.CreateImagePipeline.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCreateImagePipelineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreateImagePipeline.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateImagePipeline.put>[0]
        options?: Parameters<typeof client.CreateImagePipeline.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateImagePipeline.put>[0]
            options?: Parameters<typeof client.CreateImagePipeline.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateImagePipeline.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCreateImageRecipeKey() {
  return ['CreateImageRecipe', '/CreateImageRecipe', 'PUT'] as const
}

export function usePutCreateImageRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.CreateImageRecipe.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CreateImageRecipe.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateImageRecipe.put>[0]
      options?: Parameters<typeof client.CreateImageRecipe.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCreateImageRecipeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CreateImageRecipe.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateImageRecipe.put>[0]
        options?: Parameters<typeof client.CreateImageRecipe.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateImageRecipe.put>[0]
            options?: Parameters<typeof client.CreateImageRecipe.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateImageRecipe.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCreateInfrastructureConfigurationKey() {
  return ['CreateInfrastructureConfiguration', '/CreateInfrastructureConfiguration', 'PUT'] as const
}

export function usePutCreateInfrastructureConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CreateInfrastructureConfiguration.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.CreateInfrastructureConfiguration.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CreateInfrastructureConfiguration.put>[0]
      options?: Parameters<typeof client.CreateInfrastructureConfiguration.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCreateInfrastructureConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.CreateInfrastructureConfiguration.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CreateInfrastructureConfiguration.put>[0]
        options?: Parameters<typeof client.CreateInfrastructureConfiguration.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CreateInfrastructureConfiguration.put>[0]
            options?: Parameters<typeof client.CreateInfrastructureConfiguration.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.CreateInfrastructureConfiguration.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDeleteComponentComponentBuildVersionArnKey() {
  return [
    'DeleteComponent#componentBuildVersionArn',
    '/DeleteComponent#componentBuildVersionArn',
    'DELETE',
  ] as const
}

export function useDeleteDeleteComponentComponentBuildVersionArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['DeleteComponent#componentBuildVersionArn']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['DeleteComponent#componentBuildVersionArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['DeleteComponent#componentBuildVersionArn']['delete']>[0]
      options: Parameters<(typeof client)['DeleteComponent#componentBuildVersionArn']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDeleteComponentComponentBuildVersionArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['DeleteComponent#componentBuildVersionArn']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['DeleteComponent#componentBuildVersionArn']['delete']>[0]
        options: Parameters<
          (typeof client)['DeleteComponent#componentBuildVersionArn']['delete']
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
            body?: Parameters<
              (typeof client)['DeleteComponent#componentBuildVersionArn']['delete']
            >[0]
            options: Parameters<
              (typeof client)['DeleteComponent#componentBuildVersionArn']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['DeleteComponent#componentBuildVersionArn'].delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDeleteContainerRecipeContainerRecipeArnKey() {
  return [
    'DeleteContainerRecipe#containerRecipeArn',
    '/DeleteContainerRecipe#containerRecipeArn',
    'DELETE',
  ] as const
}

export function useDeleteDeleteContainerRecipeContainerRecipeArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']>[0]
      options: Parameters<(typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDeleteContainerRecipeContainerRecipeArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']>[0]
        options: Parameters<
          (typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']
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
            body?: Parameters<
              (typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']
            >[0]
            options: Parameters<
              (typeof client)['DeleteContainerRecipe#containerRecipeArn']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['DeleteContainerRecipe#containerRecipeArn'].delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDeleteDistributionConfigurationDistributionConfigurationArnKey() {
  return [
    'DeleteDistributionConfiguration#distributionConfigurationArn',
    '/DeleteDistributionConfiguration#distributionConfigurationArn',
    'DELETE',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
      >[0]
      options: Parameters<
        (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteDeleteDistributionConfigurationDistributionConfigurationArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
        >[0]
        options: Parameters<
          (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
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
            body?: Parameters<
              (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
            >[0]
            options: Parameters<
              (typeof client)['DeleteDistributionConfiguration#distributionConfigurationArn']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'DeleteDistributionConfiguration#distributionConfigurationArn'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDeleteImageImageBuildVersionArnKey() {
  return [
    'DeleteImage#imageBuildVersionArn',
    '/DeleteImage#imageBuildVersionArn',
    'DELETE',
  ] as const
}

export function useDeleteDeleteImageImageBuildVersionArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>[0]
      options: Parameters<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDeleteImageImageBuildVersionArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>[0]
        options: Parameters<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>[0]
            options: Parameters<(typeof client)['DeleteImage#imageBuildVersionArn']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['DeleteImage#imageBuildVersionArn'].delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDeleteImagePipelineImagePipelineArnKey() {
  return [
    'DeleteImagePipeline#imagePipelineArn',
    '/DeleteImagePipeline#imagePipelineArn',
    'DELETE',
  ] as const
}

export function useDeleteDeleteImagePipelineImagePipelineArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>[0]
      options: Parameters<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDeleteImagePipelineImagePipelineArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>[0]
        options: Parameters<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']>[0]
            options: Parameters<
              (typeof client)['DeleteImagePipeline#imagePipelineArn']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['DeleteImagePipeline#imagePipelineArn'].delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDeleteImageRecipeImageRecipeArnKey() {
  return [
    'DeleteImageRecipe#imageRecipeArn',
    '/DeleteImageRecipe#imageRecipeArn',
    'DELETE',
  ] as const
}

export function useDeleteDeleteImageRecipeImageRecipeArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>[0]
      options: Parameters<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDeleteImageRecipeImageRecipeArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>[0]
        options: Parameters<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>[0]
            options: Parameters<(typeof client)['DeleteImageRecipe#imageRecipeArn']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['DeleteImageRecipe#imageRecipeArn'].delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDeleteInfrastructureConfigurationInfrastructureConfigurationArnKey() {
  return [
    'DeleteInfrastructureConfiguration#infrastructureConfigurationArn',
    '/DeleteInfrastructureConfiguration#infrastructureConfigurationArn',
    'DELETE',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
      >[0]
      options: Parameters<
        (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteDeleteInfrastructureConfigurationInfrastructureConfigurationArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
        >[0]
        options: Parameters<
          (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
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
            body?: Parameters<
              (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
            >[0]
            options: Parameters<
              (typeof client)['DeleteInfrastructureConfiguration#infrastructureConfigurationArn']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'DeleteInfrastructureConfiguration#infrastructureConfigurationArn'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetComponentComponentBuildVersionArnKey(
  options: Parameters<(typeof client)['GetComponent#componentBuildVersionArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetComponent#componentBuildVersionArn',
    '/GetComponent#componentBuildVersionArn',
    keyArgs,
  ] as const
}

export function useGetGetComponentComponentBuildVersionArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetComponent#componentBuildVersionArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetComponent#componentBuildVersionArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetComponent#componentBuildVersionArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetComponentComponentBuildVersionArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['GetComponent#componentBuildVersionArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetComponent#componentBuildVersionArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetComponentComponentBuildVersionArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetComponent#componentBuildVersionArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetComponent#componentBuildVersionArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetComponent#componentBuildVersionArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetComponentComponentBuildVersionArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['GetComponent#componentBuildVersionArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetComponent#componentBuildVersionArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetComponentPolicyComponentArnKey(
  options: Parameters<(typeof client)['GetComponentPolicy#componentArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GetComponentPolicy#componentArn', '/GetComponentPolicy#componentArn', keyArgs] as const
}

export function useGetGetComponentPolicyComponentArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetComponentPolicy#componentArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetComponentPolicy#componentArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetComponentPolicy#componentArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetComponentPolicyComponentArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['GetComponentPolicy#componentArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['GetComponentPolicy#componentArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetComponentPolicyComponentArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetComponentPolicy#componentArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetComponentPolicy#componentArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetComponentPolicy#componentArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetComponentPolicyComponentArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['GetComponentPolicy#componentArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['GetComponentPolicy#componentArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetContainerRecipeContainerRecipeArnKey(
  options: Parameters<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetContainerRecipe#containerRecipeArn',
    '/GetContainerRecipe#containerRecipeArn',
    keyArgs,
  ] as const
}

export function useGetGetContainerRecipeContainerRecipeArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetContainerRecipeContainerRecipeArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetContainerRecipe#containerRecipeArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetContainerRecipeContainerRecipeArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetContainerRecipeContainerRecipeArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['GetContainerRecipe#containerRecipeArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetContainerRecipe#containerRecipeArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetContainerRecipePolicyContainerRecipeArnKey(
  options: Parameters<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetContainerRecipePolicy#containerRecipeArn',
    '/GetContainerRecipePolicy#containerRecipeArn',
    keyArgs,
  ] as const
}

export function useGetGetContainerRecipePolicyContainerRecipeArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetContainerRecipePolicyContainerRecipeArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetContainerRecipePolicy#containerRecipeArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetContainerRecipePolicyContainerRecipeArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetContainerRecipePolicyContainerRecipeArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['GetContainerRecipePolicy#containerRecipeArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetContainerRecipePolicy#containerRecipeArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetDistributionConfigurationDistributionConfigurationArnKey(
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

export function useGetGetDistributionConfigurationDistributionConfigurationArn<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetDistributionConfigurationDistributionConfigurationArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetDistributionConfiguration#distributionConfigurationArn'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetDistributionConfigurationDistributionConfigurationArn<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetDistributionConfigurationDistributionConfigurationArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['GetDistributionConfiguration#distributionConfigurationArn']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetDistributionConfiguration#distributionConfigurationArn'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetImageImageBuildVersionArnKey(
  options: Parameters<(typeof client)['GetImage#imageBuildVersionArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GetImage#imageBuildVersionArn', '/GetImage#imageBuildVersionArn', keyArgs] as const
}

export function useGetGetImageImageBuildVersionArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImage#imageBuildVersionArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetImage#imageBuildVersionArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetImage#imageBuildVersionArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetImageImageBuildVersionArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['GetImage#imageBuildVersionArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['GetImage#imageBuildVersionArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetImageImageBuildVersionArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImage#imageBuildVersionArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetImage#imageBuildVersionArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetImage#imageBuildVersionArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetImageImageBuildVersionArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['GetImage#imageBuildVersionArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['GetImage#imageBuildVersionArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetImagePipelineImagePipelineArnKey(
  options: Parameters<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetImagePipeline#imagePipelineArn',
    '/GetImagePipeline#imagePipelineArn',
    keyArgs,
  ] as const
}

export function useGetGetImagePipelineImagePipelineArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetImagePipelineImagePipelineArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['GetImagePipeline#imagePipelineArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetImagePipelineImagePipelineArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetImagePipelineImagePipelineArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['GetImagePipeline#imagePipelineArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['GetImagePipeline#imagePipelineArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetImagePolicyImageArnKey(
  options: Parameters<(typeof client)['GetImagePolicy#imageArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GetImagePolicy#imageArn', '/GetImagePolicy#imageArn', keyArgs] as const
}

export function useGetGetImagePolicyImageArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImagePolicy#imageArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetImagePolicy#imageArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetImagePolicy#imageArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetImagePolicyImageArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['GetImagePolicy#imageArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['GetImagePolicy#imageArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetImagePolicyImageArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImagePolicy#imageArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetImagePolicy#imageArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetImagePolicy#imageArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetImagePolicyImageArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['GetImagePolicy#imageArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['GetImagePolicy#imageArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetImageRecipeImageRecipeArnKey(
  options: Parameters<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['GetImageRecipe#imageRecipeArn', '/GetImageRecipe#imageRecipeArn', keyArgs] as const
}

export function useGetGetImageRecipeImageRecipeArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetImageRecipeImageRecipeArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['GetImageRecipe#imageRecipeArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetImageRecipeImageRecipeArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetImageRecipeImageRecipeArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['GetImageRecipe#imageRecipeArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['GetImageRecipe#imageRecipeArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetImageRecipePolicyImageRecipeArnKey(
  options: Parameters<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetImageRecipePolicy#imageRecipeArn',
    '/GetImageRecipePolicy#imageRecipeArn',
    keyArgs,
  ] as const
}

export function useGetGetImageRecipePolicyImageRecipeArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetImageRecipePolicyImageRecipeArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetImageRecipePolicy#imageRecipeArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetImageRecipePolicyImageRecipeArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetImageRecipePolicyImageRecipeArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['GetImageRecipePolicy#imageRecipeArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetImageRecipePolicy#imageRecipeArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetInfrastructureConfigurationInfrastructureConfigurationArnKey(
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

export function useGetGetInfrastructureConfigurationInfrastructureConfigurationArn<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetInfrastructureConfigurationInfrastructureConfigurationArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetInfrastructureConfiguration#infrastructureConfigurationArn'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetInfrastructureConfigurationInfrastructureConfigurationArn<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetInfrastructureConfigurationInfrastructureConfigurationArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['GetInfrastructureConfiguration#infrastructureConfigurationArn']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetInfrastructureConfiguration#infrastructureConfigurationArn'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetWorkflowExecutionWorkflowExecutionIdKey(
  options: Parameters<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetWorkflowExecution#workflowExecutionId',
    '/GetWorkflowExecution#workflowExecutionId',
    keyArgs,
  ] as const
}

export function useGetGetWorkflowExecutionWorkflowExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetWorkflowExecutionWorkflowExecutionIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetWorkflowExecution#workflowExecutionId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetWorkflowExecutionWorkflowExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetWorkflowExecutionWorkflowExecutionIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['GetWorkflowExecution#workflowExecutionId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetWorkflowExecution#workflowExecutionId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetWorkflowStepExecutionStepExecutionIdKey(
  options: Parameters<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'GetWorkflowStepExecution#stepExecutionId',
    '/GetWorkflowStepExecution#stepExecutionId',
    keyArgs,
  ] as const
}

export function useGetGetWorkflowStepExecutionStepExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetWorkflowStepExecutionStepExecutionIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetWorkflowStepExecution#stepExecutionId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetWorkflowStepExecutionStepExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetWorkflowStepExecutionStepExecutionIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['GetWorkflowStepExecution#stepExecutionId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['GetWorkflowStepExecution#stepExecutionId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutImportComponentKey() {
  return ['ImportComponent', '/ImportComponent', 'PUT'] as const
}

export function usePutImportComponent<
  TError = Exclude<Awaited<ReturnType<typeof client.ImportComponent.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ImportComponent.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ImportComponent.put>[0]
      options?: Parameters<typeof client.ImportComponent.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutImportComponentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ImportComponent.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ImportComponent.put>[0]
        options?: Parameters<typeof client.ImportComponent.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ImportComponent.put>[0]
            options?: Parameters<typeof client.ImportComponent.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.ImportComponent.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutImportVmImageKey() {
  return ['ImportVmImage', '/ImportVmImage', 'PUT'] as const
}

export function usePutImportVmImage<
  TError = Exclude<Awaited<ReturnType<typeof client.ImportVmImage.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ImportVmImage.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ImportVmImage.put>[0]
      options?: Parameters<typeof client.ImportVmImage.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutImportVmImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ImportVmImage.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ImportVmImage.put>[0]
        options?: Parameters<typeof client.ImportVmImage.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ImportVmImage.put>[0]
            options?: Parameters<typeof client.ImportVmImage.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.ImportVmImage.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListComponentBuildVersionsKey() {
  return ['ListComponentBuildVersions', '/ListComponentBuildVersions', 'POST'] as const
}

export function usePostListComponentBuildVersions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListComponentBuildVersions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ListComponentBuildVersions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListComponentBuildVersions.post>[0]
      options?: Parameters<typeof client.ListComponentBuildVersions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListComponentBuildVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListComponentBuildVersions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListComponentBuildVersions.post>[0]
        options?: Parameters<typeof client.ListComponentBuildVersions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListComponentBuildVersions.post>[0]
            options?: Parameters<typeof client.ListComponentBuildVersions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListComponentBuildVersions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListComponentsKey() {
  return ['ListComponents', '/ListComponents', 'POST'] as const
}

export function usePostListComponents<
  TError = Exclude<Awaited<ReturnType<typeof client.ListComponents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListComponents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListComponents.post>[0]
      options?: Parameters<typeof client.ListComponents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListComponentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListComponents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListComponents.post>[0]
        options?: Parameters<typeof client.ListComponents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListComponents.post>[0]
            options?: Parameters<typeof client.ListComponents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListComponents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListContainerRecipesKey() {
  return ['ListContainerRecipes', '/ListContainerRecipes', 'POST'] as const
}

export function usePostListContainerRecipes<
  TError = Exclude<Awaited<ReturnType<typeof client.ListContainerRecipes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListContainerRecipes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListContainerRecipes.post>[0]
      options?: Parameters<typeof client.ListContainerRecipes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListContainerRecipesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListContainerRecipes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListContainerRecipes.post>[0]
        options?: Parameters<typeof client.ListContainerRecipes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListContainerRecipes.post>[0]
            options?: Parameters<typeof client.ListContainerRecipes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListContainerRecipes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListDistributionConfigurationsKey() {
  return ['ListDistributionConfigurations', '/ListDistributionConfigurations', 'POST'] as const
}

export function usePostListDistributionConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListDistributionConfigurations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ListDistributionConfigurations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListDistributionConfigurations.post>[0]
      options?: Parameters<typeof client.ListDistributionConfigurations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListDistributionConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListDistributionConfigurations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListDistributionConfigurations.post>[0]
        options?: Parameters<typeof client.ListDistributionConfigurations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListDistributionConfigurations.post>[0]
            options?: Parameters<typeof client.ListDistributionConfigurations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListDistributionConfigurations.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListImageBuildVersionsKey() {
  return ['ListImageBuildVersions', '/ListImageBuildVersions', 'POST'] as const
}

export function usePostListImageBuildVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImageBuildVersions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ListImageBuildVersions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListImageBuildVersions.post>[0]
      options?: Parameters<typeof client.ListImageBuildVersions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListImageBuildVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListImageBuildVersions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListImageBuildVersions.post>[0]
        options?: Parameters<typeof client.ListImageBuildVersions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListImageBuildVersions.post>[0]
            options?: Parameters<typeof client.ListImageBuildVersions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListImageBuildVersions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListImagePackagesKey() {
  return ['ListImagePackages', '/ListImagePackages', 'POST'] as const
}

export function usePostListImagePackages<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImagePackages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListImagePackages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListImagePackages.post>[0]
      options?: Parameters<typeof client.ListImagePackages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListImagePackagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListImagePackages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListImagePackages.post>[0]
        options?: Parameters<typeof client.ListImagePackages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListImagePackages.post>[0]
            options?: Parameters<typeof client.ListImagePackages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListImagePackages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListImagePipelineImagesKey() {
  return ['ListImagePipelineImages', '/ListImagePipelineImages', 'POST'] as const
}

export function usePostListImagePipelineImages<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImagePipelineImages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ListImagePipelineImages.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListImagePipelineImages.post>[0]
      options?: Parameters<typeof client.ListImagePipelineImages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListImagePipelineImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListImagePipelineImages.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListImagePipelineImages.post>[0]
        options?: Parameters<typeof client.ListImagePipelineImages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListImagePipelineImages.post>[0]
            options?: Parameters<typeof client.ListImagePipelineImages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListImagePipelineImages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListImagePipelinesKey() {
  return ['ListImagePipelines', '/ListImagePipelines', 'POST'] as const
}

export function usePostListImagePipelines<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImagePipelines.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListImagePipelines.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListImagePipelines.post>[0]
      options?: Parameters<typeof client.ListImagePipelines.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListImagePipelinesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListImagePipelines.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListImagePipelines.post>[0]
        options?: Parameters<typeof client.ListImagePipelines.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListImagePipelines.post>[0]
            options?: Parameters<typeof client.ListImagePipelines.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListImagePipelines.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListImageRecipesKey() {
  return ['ListImageRecipes', '/ListImageRecipes', 'POST'] as const
}

export function usePostListImageRecipes<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImageRecipes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListImageRecipes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListImageRecipes.post>[0]
      options?: Parameters<typeof client.ListImageRecipes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListImageRecipesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListImageRecipes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListImageRecipes.post>[0]
        options?: Parameters<typeof client.ListImageRecipes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListImageRecipes.post>[0]
            options?: Parameters<typeof client.ListImageRecipes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListImageRecipes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListImageScanFindingAggregationsKey() {
  return ['ListImageScanFindingAggregations', '/ListImageScanFindingAggregations', 'POST'] as const
}

export function usePostListImageScanFindingAggregations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListImageScanFindingAggregations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ListImageScanFindingAggregations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListImageScanFindingAggregations.post>[0]
      options?: Parameters<typeof client.ListImageScanFindingAggregations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListImageScanFindingAggregationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListImageScanFindingAggregations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListImageScanFindingAggregations.post>[0]
        options?: Parameters<typeof client.ListImageScanFindingAggregations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListImageScanFindingAggregations.post>[0]
            options?: Parameters<typeof client.ListImageScanFindingAggregations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListImageScanFindingAggregations.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListImageScanFindingsKey() {
  return ['ListImageScanFindings', '/ListImageScanFindings', 'POST'] as const
}

export function usePostListImageScanFindings<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImageScanFindings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListImageScanFindings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListImageScanFindings.post>[0]
      options?: Parameters<typeof client.ListImageScanFindings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListImageScanFindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListImageScanFindings.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListImageScanFindings.post>[0]
        options?: Parameters<typeof client.ListImageScanFindings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListImageScanFindings.post>[0]
            options?: Parameters<typeof client.ListImageScanFindings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListImageScanFindings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListImagesKey() {
  return ['ListImages', '/ListImages', 'POST'] as const
}

export function usePostListImages<
  TError = Exclude<Awaited<ReturnType<typeof client.ListImages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ListImages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListImages.post>[0]
      options?: Parameters<typeof client.ListImages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ListImages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListImages.post>[0]
        options?: Parameters<typeof client.ListImages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListImages.post>[0]
            options?: Parameters<typeof client.ListImages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListImages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListInfrastructureConfigurationsKey() {
  return ['ListInfrastructureConfigurations', '/ListInfrastructureConfigurations', 'POST'] as const
}

export function usePostListInfrastructureConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListInfrastructureConfigurations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ListInfrastructureConfigurations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListInfrastructureConfigurations.post>[0]
      options?: Parameters<typeof client.ListInfrastructureConfigurations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListInfrastructureConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListInfrastructureConfigurations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListInfrastructureConfigurations.post>[0]
        options?: Parameters<typeof client.ListInfrastructureConfigurations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListInfrastructureConfigurations.post>[0]
            options?: Parameters<typeof client.ListInfrastructureConfigurations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListInfrastructureConfigurations.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListWorkflowExecutionsKey() {
  return ['ListWorkflowExecutions', '/ListWorkflowExecutions', 'POST'] as const
}

export function usePostListWorkflowExecutions<
  TError = Exclude<Awaited<ReturnType<typeof client.ListWorkflowExecutions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ListWorkflowExecutions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListWorkflowExecutions.post>[0]
      options?: Parameters<typeof client.ListWorkflowExecutions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListWorkflowExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListWorkflowExecutions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListWorkflowExecutions.post>[0]
        options?: Parameters<typeof client.ListWorkflowExecutions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListWorkflowExecutions.post>[0]
            options?: Parameters<typeof client.ListWorkflowExecutions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListWorkflowExecutions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListWorkflowStepExecutionsKey() {
  return ['ListWorkflowStepExecutions', '/ListWorkflowStepExecutions', 'POST'] as const
}

export function usePostListWorkflowStepExecutions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ListWorkflowStepExecutions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ListWorkflowStepExecutions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ListWorkflowStepExecutions.post>[0]
      options?: Parameters<typeof client.ListWorkflowStepExecutions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListWorkflowStepExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ListWorkflowStepExecutions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ListWorkflowStepExecutions.post>[0]
        options?: Parameters<typeof client.ListWorkflowStepExecutions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ListWorkflowStepExecutions.post>[0]
            options?: Parameters<typeof client.ListWorkflowStepExecutions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ListWorkflowStepExecutions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutPutComponentPolicyKey() {
  return ['PutComponentPolicy', '/PutComponentPolicy', 'PUT'] as const
}

export function usePutPutComponentPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.PutComponentPolicy.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PutComponentPolicy.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PutComponentPolicy.put>[0]
      options?: Parameters<typeof client.PutComponentPolicy.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPutComponentPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PutComponentPolicy.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PutComponentPolicy.put>[0]
        options?: Parameters<typeof client.PutComponentPolicy.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PutComponentPolicy.put>[0]
            options?: Parameters<typeof client.PutComponentPolicy.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.PutComponentPolicy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutPutContainerRecipePolicyKey() {
  return ['PutContainerRecipePolicy', '/PutContainerRecipePolicy', 'PUT'] as const
}

export function usePutPutContainerRecipePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.PutContainerRecipePolicy.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.PutContainerRecipePolicy.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PutContainerRecipePolicy.put>[0]
      options?: Parameters<typeof client.PutContainerRecipePolicy.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPutContainerRecipePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.PutContainerRecipePolicy.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PutContainerRecipePolicy.put>[0]
        options?: Parameters<typeof client.PutContainerRecipePolicy.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PutContainerRecipePolicy.put>[0]
            options?: Parameters<typeof client.PutContainerRecipePolicy.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.PutContainerRecipePolicy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutPutImagePolicyKey() {
  return ['PutImagePolicy', '/PutImagePolicy', 'PUT'] as const
}

export function usePutPutImagePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.PutImagePolicy.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PutImagePolicy.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PutImagePolicy.put>[0]
      options?: Parameters<typeof client.PutImagePolicy.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPutImagePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PutImagePolicy.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PutImagePolicy.put>[0]
        options?: Parameters<typeof client.PutImagePolicy.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PutImagePolicy.put>[0]
            options?: Parameters<typeof client.PutImagePolicy.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.PutImagePolicy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutPutImageRecipePolicyKey() {
  return ['PutImageRecipePolicy', '/PutImageRecipePolicy', 'PUT'] as const
}

export function usePutPutImageRecipePolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.PutImageRecipePolicy.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.PutImageRecipePolicy.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.PutImageRecipePolicy.put>[0]
      options?: Parameters<typeof client.PutImageRecipePolicy.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPutImageRecipePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.PutImageRecipePolicy.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.PutImageRecipePolicy.put>[0]
        options?: Parameters<typeof client.PutImageRecipePolicy.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.PutImageRecipePolicy.put>[0]
            options?: Parameters<typeof client.PutImageRecipePolicy.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.PutImageRecipePolicy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutStartImagePipelineExecutionKey() {
  return ['StartImagePipelineExecution', '/StartImagePipelineExecution', 'PUT'] as const
}

export function usePutStartImagePipelineExecution<
  TError = Exclude<
    Awaited<ReturnType<typeof client.StartImagePipelineExecution.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.StartImagePipelineExecution.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.StartImagePipelineExecution.put>[0]
      options?: Parameters<typeof client.StartImagePipelineExecution.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutStartImagePipelineExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.StartImagePipelineExecution.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.StartImagePipelineExecution.put>[0]
        options?: Parameters<typeof client.StartImagePipelineExecution.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.StartImagePipelineExecution.put>[0]
            options?: Parameters<typeof client.StartImagePipelineExecution.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.StartImagePipelineExecution.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUpdateDistributionConfigurationKey() {
  return ['UpdateDistributionConfiguration', '/UpdateDistributionConfiguration', 'PUT'] as const
}

export function usePutUpdateDistributionConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateDistributionConfiguration.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.UpdateDistributionConfiguration.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateDistributionConfiguration.put>[0]
      options?: Parameters<typeof client.UpdateDistributionConfiguration.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUpdateDistributionConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.UpdateDistributionConfiguration.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateDistributionConfiguration.put>[0]
        options?: Parameters<typeof client.UpdateDistributionConfiguration.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateDistributionConfiguration.put>[0]
            options?: Parameters<typeof client.UpdateDistributionConfiguration.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateDistributionConfiguration.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUpdateImagePipelineKey() {
  return ['UpdateImagePipeline', '/UpdateImagePipeline', 'PUT'] as const
}

export function usePutUpdateImagePipeline<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateImagePipeline.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.UpdateImagePipeline.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateImagePipeline.put>[0]
      options?: Parameters<typeof client.UpdateImagePipeline.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUpdateImagePipelineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.UpdateImagePipeline.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateImagePipeline.put>[0]
        options?: Parameters<typeof client.UpdateImagePipeline.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateImagePipeline.put>[0]
            options?: Parameters<typeof client.UpdateImagePipeline.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateImagePipeline.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUpdateInfrastructureConfigurationKey() {
  return ['UpdateInfrastructureConfiguration', '/UpdateInfrastructureConfiguration', 'PUT'] as const
}

export function usePutUpdateInfrastructureConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.UpdateInfrastructureConfiguration.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.UpdateInfrastructureConfiguration.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.UpdateInfrastructureConfiguration.put>[0]
      options?: Parameters<typeof client.UpdateInfrastructureConfiguration.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUpdateInfrastructureConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.UpdateInfrastructureConfiguration.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.UpdateInfrastructureConfiguration.put>[0]
        options?: Parameters<typeof client.UpdateInfrastructureConfiguration.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.UpdateInfrastructureConfiguration.put>[0]
            options?: Parameters<typeof client.UpdateInfrastructureConfiguration.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.UpdateInfrastructureConfiguration.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
