import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetEntitiesKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceSearchThingsKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceTagResourceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceUntagResourceKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate'] as const
}

export function getXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsKey() {
  return ['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions'] as const
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetEntitiesKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceGetEntities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceGetEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceSearchEntities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceSearchThingsKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceSearchThings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceSearchThingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceTagResourceKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.TagResource',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsKey() {
  return [
    '#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions',
    '/#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions',
    'POST',
  ] as const
}

export function usePostXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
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
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
