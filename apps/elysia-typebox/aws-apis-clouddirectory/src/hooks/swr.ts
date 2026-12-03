import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAmazonclouddirectoryKey() {
  return ['amazonclouddirectory'] as const
}

export function getPutAmazonclouddirectory20170111ObjectFacetsXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/facets#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111ObjectFacetsXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111ObjectFacetsXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
          'facets#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111SchemaApplyXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/apply#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111SchemaApplyXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111SchemaApplyXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema[
          'apply#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111ObjectAttachXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/attach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111ObjectAttachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111ObjectAttachXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
          'attach#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111PolicyAttachXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/policy/attach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111PolicyAttachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111PolicyAttachXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].policy[
          'attach#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111IndexAttachXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/index/attach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111IndexAttachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111IndexAttachXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].index[
          'attach#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111TypedlinkAttachXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/attach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111TypedlinkAttachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAmazonclouddirectory20170111TypedlinkAttachXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink[
          'attach#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111BatchreadXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/batchread#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111BatchreadXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111BatchreadXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'][
          'batchread#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111BatchwriteXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/batchwrite#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111BatchwriteXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111BatchwriteXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'][
          'batchwrite#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111DirectoryCreateXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/directory/create#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111DirectoryCreateXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAmazonclouddirectory20170111DirectoryCreateXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].directory[
          'create#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111FacetCreateXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/facet/create#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111FacetCreateXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111FacetCreateXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].facet[
          'create#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111IndexXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/index#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111IndexXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111IndexXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'][
          'index#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111ObjectXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111ObjectXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111ObjectXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'][
          'object#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111SchemaCreateKey() {
  return ['amazonclouddirectory', '/amazonclouddirectory/2017-01-11/schema/create', 'PUT'] as const
}

export function usePutAmazonclouddirectory20170111SchemaCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111SchemaCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']
        >[0]
        options?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema.create.put(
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

export function getPutAmazonclouddirectory20170111TypedlinkFacetCreateXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/facet/create#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111TypedlinkFacetCreateXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAmazonclouddirectory20170111TypedlinkFacetCreateXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink.facet[
          'create#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111DirectoryXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/directory#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111DirectoryXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111DirectoryXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'][
          'directory#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111FacetDeleteXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/facet/delete#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111FacetDeleteXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111FacetDeleteXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].facet[
          'delete#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111ObjectDeleteXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/delete#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111ObjectDeleteXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111ObjectDeleteXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
          'delete#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111SchemaXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111SchemaXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111SchemaXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'][
          'schema#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111TypedlinkFacetDeleteXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/facet/delete#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111TypedlinkFacetDeleteXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAmazonclouddirectory20170111TypedlinkFacetDeleteXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink.facet[
          'delete#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111IndexDetachXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/index/detach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111IndexDetachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111IndexDetachXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].index[
          'detach#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111ObjectDetachXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/detach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111ObjectDetachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111ObjectDetachXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
          'detach#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111PolicyDetachXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/policy/detach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111PolicyDetachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111PolicyDetachXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].policy[
          'detach#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111TypedlinkDetachXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/detach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111TypedlinkDetachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAmazonclouddirectory20170111TypedlinkDetachXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink[
          'detach#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111DirectoryDisableXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/directory/disable#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111DirectoryDisableXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAmazonclouddirectory20170111DirectoryDisableXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].directory[
          'disable#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111DirectoryEnableXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/directory/enable#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111DirectoryEnableXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAmazonclouddirectory20170111DirectoryEnableXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].directory[
          'enable#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111SchemaGetappliedschemaKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/getappliedschema',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111SchemaGetappliedschema<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111SchemaGetappliedschemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
        >[0]
        options?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory[
          '2017-01-11'
        ].schema.getappliedschema.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111DirectoryGetXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/directory/get#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111DirectoryGetXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111DirectoryGetXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].directory[
          'get#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111FacetXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/facet#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111FacetXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111FacetXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'][
          'facet#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111FacetXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/facet#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111FacetXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111FacetXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'][
          'facet#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111TypedlinkAttributesGetXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/attributes/get#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111TypedlinkAttributesGetXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAmazonclouddirectory20170111TypedlinkAttributesGetXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory[
          '2017-01-11'
        ].typedlink.attributes['get#x-amz-data-partition'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111ObjectAttributesGetXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/attributes/get#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111ObjectAttributesGetXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAmazonclouddirectory20170111ObjectAttributesGetXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].object.attributes[
          'get#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111ObjectInformationXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/information#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111ObjectInformationXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAmazonclouddirectory20170111ObjectInformationXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
          'information#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/json#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111SchemaJsonXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema[
          'json#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/json#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111SchemaJsonXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema[
          'json#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111TypedlinkFacetGetXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/facet/get#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111TypedlinkFacetGetXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAmazonclouddirectory20170111TypedlinkFacetGetXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink.facet[
          'get#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111SchemaAppliedKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/applied',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111SchemaApplied<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111SchemaAppliedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']
        >[0]
        options?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema.applied.post(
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

export function getPostAmazonclouddirectory20170111ObjectIndicesXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/indices#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111ObjectIndicesXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111ObjectIndicesXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
          'indices#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111SchemaDevelopmentKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/development',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111SchemaDevelopment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111SchemaDevelopmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
        >[0]
        options?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory[
          '2017-01-11'
        ].schema.development.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111DirectoryListKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/directory/list',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111DirectoryList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111DirectoryListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']
        >[0]
        options?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].directory.list.post(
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

export function getPostAmazonclouddirectory20170111FacetAttributesXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/facet/attributes#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111FacetAttributesXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAmazonclouddirectory20170111FacetAttributesXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].facet[
          'attributes#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111FacetListXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/facet/list#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111FacetListXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111FacetListXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].facet[
          'list#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111TypedlinkIncomingXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/incoming#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111TypedlinkIncomingXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAmazonclouddirectory20170111TypedlinkIncomingXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink[
          'incoming#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111IndexTargetsXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/index/targets#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111IndexTargetsXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111IndexTargetsXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].index[
          'targets#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111SchemaManagedKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/managed',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111SchemaManaged<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111SchemaManagedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']
        >[0]
        options?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema.managed.post(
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

export function getPostAmazonclouddirectory20170111ObjectAttributesXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/attributes#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111ObjectAttributesXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAmazonclouddirectory20170111ObjectAttributesXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
          'attributes#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111ObjectChildrenXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/children#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111ObjectChildrenXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAmazonclouddirectory20170111ObjectChildrenXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
          'children#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111ObjectParentpathsXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/parentpaths#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111ObjectParentpathsXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAmazonclouddirectory20170111ObjectParentpathsXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
          'parentpaths#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111ObjectParentXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/parent#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111ObjectParentXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111ObjectParentXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
          'parent#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111ObjectPolicyXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/policy#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111ObjectPolicyXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111ObjectPolicyXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
          'policy#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111TypedlinkOutgoingXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/outgoing#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111TypedlinkOutgoingXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAmazonclouddirectory20170111TypedlinkOutgoingXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink[
          'outgoing#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111PolicyAttachmentXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/policy/attachment#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111PolicyAttachmentXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAmazonclouddirectory20170111PolicyAttachmentXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].policy[
          'attachment#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111SchemaPublishedKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/published',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111SchemaPublished<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111SchemaPublishedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']
        >[0]
        options?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory[
          '2017-01-11'
        ].schema.published.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111TagsKey() {
  return ['amazonclouddirectory', '/amazonclouddirectory/2017-01-11/tags', 'POST'] as const
}

export function usePostAmazonclouddirectory20170111Tags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']>[0]
      options?: Parameters<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111TagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']>[0]
        options?: Parameters<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']>[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].tags.post(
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

export function getPostAmazonclouddirectory20170111TypedlinkFacetAttributesXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/facet/attributes#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111TypedlinkFacetAttributesXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAmazonclouddirectory20170111TypedlinkFacetAttributesXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink.facet[
          'attributes#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111TypedlinkFacetListXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/facet/list#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111TypedlinkFacetListXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAmazonclouddirectory20170111TypedlinkFacetListXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink.facet[
          'list#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAmazonclouddirectory20170111PolicyLookupXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/policy/lookup#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111PolicyLookupXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAmazonclouddirectory20170111PolicyLookupXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].policy[
          'lookup#x-amz-data-partition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111SchemaPublishXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/publish#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111SchemaPublishXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111SchemaPublishXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema[
          'publish#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111ObjectFacetsDeleteXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/facets/delete#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111ObjectFacetsDeleteXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAmazonclouddirectory20170111ObjectFacetsDeleteXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].object.facets[
          'delete#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111TagsAddKey() {
  return ['amazonclouddirectory', '/amazonclouddirectory/2017-01-11/tags/add', 'PUT'] as const
}

export function usePutAmazonclouddirectory20170111TagsAdd<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']>[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111TagsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']
        >[0]
        options?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].tags.add.put(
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

export function getPutAmazonclouddirectory20170111TagsRemoveKey() {
  return ['amazonclouddirectory', '/amazonclouddirectory/2017-01-11/tags/remove', 'PUT'] as const
}

export function usePutAmazonclouddirectory20170111TagsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111TagsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']
        >[0]
        options?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].tags.remove.put(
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

export function getPostAmazonclouddirectory20170111TypedlinkAttributesUpdateXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/attributes/update#x-amz-data-partition',
    'POST',
  ] as const
}

export function usePostAmazonclouddirectory20170111TypedlinkAttributesUpdateXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAmazonclouddirectory20170111TypedlinkAttributesUpdateXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory[
          '2017-01-11'
        ].typedlink.attributes['update#x-amz-data-partition'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111ObjectUpdateXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/update#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111ObjectUpdateXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111ObjectUpdateXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
          'update#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111SchemaUpdateXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/update#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111SchemaUpdateXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111SchemaUpdateXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema[
          'update#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111TypedlinkFacetXAmzDataPartitionKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/facet#x-amz-data-partition',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111TypedlinkFacetXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111TypedlinkFacetXAmzDataPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
        >[0]
        options: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink[
          'facet#x-amz-data-partition'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111SchemaUpgradeappliedKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/upgradeapplied',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111SchemaUpgradeapplied<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111SchemaUpgradeappliedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
        >[0]
        options?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory[
          '2017-01-11'
        ].schema.upgradeapplied.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAmazonclouddirectory20170111SchemaUpgradepublishedKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/upgradepublished',
    'PUT',
  ] as const
}

export function usePutAmazonclouddirectory20170111SchemaUpgradepublished<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAmazonclouddirectory20170111SchemaUpgradepublishedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
        >[0]
        options?: Parameters<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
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
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.amazonclouddirectory[
          '2017-01-11'
        ].schema.upgradepublished.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
