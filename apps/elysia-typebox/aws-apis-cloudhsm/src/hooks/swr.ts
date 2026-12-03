import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetCloudHsmFrontendServiceAddTagsToResourceKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceCreateHapgKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.CreateHapg'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceCreateHsmKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.CreateHsm'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceCreateLunaClientKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceDeleteHapgKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceDeleteHsmKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceDeleteLunaClientKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceDescribeHapgKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceDescribeHsmKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceDescribeLunaClientKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceGetConfigKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.GetConfig'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceListAvailableZonesKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceListHapgsKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ListHapgs'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceListHsmsKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ListHsms'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceListLunaClientsKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceModifyHapgKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceModifyHsmKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceModifyLunaClientKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource'] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceAddTagsToResourceKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource',
    '/#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceAddTagsToResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceAddTagsToResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceCreateHapgKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.CreateHapg',
    '/#X-Amz-Target=CloudHsmFrontendService.CreateHapg',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceCreateHapg<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceCreateHapgKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.CreateHapg'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceCreateHsmKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.CreateHsm',
    '/#X-Amz-Target=CloudHsmFrontendService.CreateHsm',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceCreateHsm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceCreateHsmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.CreateHsm'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceCreateLunaClientKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient',
    '/#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceCreateLunaClient<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceCreateLunaClientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceDeleteHapgKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.DeleteHapg',
    '/#X-Amz-Target=CloudHsmFrontendService.DeleteHapg',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceDeleteHapg<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceDeleteHapgKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.DeleteHapg'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceDeleteHsmKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.DeleteHsm',
    '/#X-Amz-Target=CloudHsmFrontendService.DeleteHsm',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceDeleteHsm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceDeleteHsmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.DeleteHsm'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceDeleteLunaClientKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient',
    '/#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceDeleteLunaClient<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceDeleteLunaClientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceDescribeHapgKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.DescribeHapg',
    '/#X-Amz-Target=CloudHsmFrontendService.DescribeHapg',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceDescribeHapg<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceDescribeHapgKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.DescribeHapg'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceDescribeHsmKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.DescribeHsm',
    '/#X-Amz-Target=CloudHsmFrontendService.DescribeHsm',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceDescribeHsm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceDescribeHsmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.DescribeHsm'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceDescribeLunaClientKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient',
    '/#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceDescribeLunaClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceDescribeLunaClientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceGetConfigKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.GetConfig',
    '/#X-Amz-Target=CloudHsmFrontendService.GetConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceGetConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceGetConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.GetConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceListAvailableZonesKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones',
    '/#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceListAvailableZones<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceListAvailableZonesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceListHapgsKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ListHapgs',
    '/#X-Amz-Target=CloudHsmFrontendService.ListHapgs',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceListHapgs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceListHapgsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.ListHapgs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceListHsmsKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ListHsms',
    '/#X-Amz-Target=CloudHsmFrontendService.ListHsms',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceListHsms<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceListHsmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CloudHsmFrontendService.ListHsms'].post(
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

export function getPostXAmzTargetCloudHsmFrontendServiceListLunaClientsKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ListLunaClients',
    '/#X-Amz-Target=CloudHsmFrontendService.ListLunaClients',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceListLunaClients<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceListLunaClientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.ListLunaClients'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource',
    '/#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceModifyHapgKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ModifyHapg',
    '/#X-Amz-Target=CloudHsmFrontendService.ModifyHapg',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceModifyHapg<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceModifyHapgKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.ModifyHapg'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceModifyHsmKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ModifyHsm',
    '/#X-Amz-Target=CloudHsmFrontendService.ModifyHsm',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceModifyHsm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceModifyHsmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.ModifyHsm'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceModifyLunaClientKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient',
    '/#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceModifyLunaClient<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceModifyLunaClientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource',
    '/#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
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
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
