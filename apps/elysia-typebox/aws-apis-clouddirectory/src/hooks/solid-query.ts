import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAmazonclouddirectoryKey() {
  return ['amazonclouddirectory'] as const
}

export function getPutAmazonclouddirectory20170111ObjectFacetsXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/facets#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111ObjectFacetsXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111ObjectFacetsXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
        'facets#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111ObjectFacetsXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111ObjectFacetsXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111SchemaApplyXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/apply#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111SchemaApplyXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111SchemaApplyXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema[
        'apply#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111SchemaApplyXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['apply#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111SchemaApplyXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111ObjectAttachXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/attach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111ObjectAttachXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111ObjectAttachXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
        'attach#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111ObjectAttachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['attach#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111ObjectAttachXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111PolicyAttachXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/policy/attach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111PolicyAttachXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111PolicyAttachXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].policy[
        'attach#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111PolicyAttachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attach#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111PolicyAttachXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111IndexAttachXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/index/attach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111IndexAttachXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111IndexAttachXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].index[
        'attach#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111IndexAttachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['index']['attach#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111IndexAttachXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111TypedlinkAttachXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/attach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111TypedlinkAttachXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111TypedlinkAttachXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink[
        'attach#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111TypedlinkAttachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attach#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111TypedlinkAttachXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111BatchreadXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/batchread#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111BatchreadXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111BatchreadXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'][
        'batchread#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111BatchreadXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['batchread#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111BatchreadXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111BatchwriteXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/batchwrite#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111BatchwriteXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111BatchwriteXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'][
        'batchwrite#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111BatchwriteXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['batchwrite#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111BatchwriteXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111DirectoryCreateXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/directory/create#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111DirectoryCreateXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111DirectoryCreateXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].directory[
        'create#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111DirectoryCreateXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['create#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111DirectoryCreateXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111FacetCreateXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/facet/create#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111FacetCreateXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111FacetCreateXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].facet[
        'create#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111FacetCreateXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['create#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111FacetCreateXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111IndexXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/index#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111IndexXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111IndexXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'][
        'index#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111IndexXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['index#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111IndexXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111ObjectXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111ObjectXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111ObjectXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'][
        'object#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111ObjectXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111ObjectXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111SchemaCreateMutationKey() {
  return ['amazonclouddirectory', '/amazonclouddirectory/2017-01-11/schema/create', 'PUT'] as const
}

export function getPutAmazonclouddirectory20170111SchemaCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111SchemaCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema.create.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111SchemaCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']>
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
                (typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['create']['put']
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
    const mutationDefaults = getPutAmazonclouddirectory20170111SchemaCreateMutationOptions<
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

export function getPutAmazonclouddirectory20170111TypedlinkFacetCreateXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/facet/create#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111TypedlinkFacetCreateXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAmazonclouddirectory20170111TypedlinkFacetCreateXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink.facet[
        'create#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111TypedlinkFacetCreateXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['create#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111TypedlinkFacetCreateXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111DirectoryXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/directory#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111DirectoryXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111DirectoryXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'][
        'directory#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111DirectoryXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111DirectoryXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111FacetDeleteXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/facet/delete#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111FacetDeleteXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111FacetDeleteXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].facet[
        'delete#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111FacetDeleteXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['delete#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111FacetDeleteXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111ObjectDeleteXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/delete#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111ObjectDeleteXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111ObjectDeleteXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
        'delete#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111ObjectDeleteXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['delete#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111ObjectDeleteXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111SchemaXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111SchemaXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111SchemaXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'][
        'schema#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111SchemaXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111SchemaXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111TypedlinkFacetDeleteXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/facet/delete#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111TypedlinkFacetDeleteXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAmazonclouddirectory20170111TypedlinkFacetDeleteXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink.facet[
        'delete#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111TypedlinkFacetDeleteXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['delete#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111TypedlinkFacetDeleteXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111IndexDetachXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/index/detach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111IndexDetachXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111IndexDetachXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].index[
        'detach#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111IndexDetachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['index']['detach#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111IndexDetachXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111ObjectDetachXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/detach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111ObjectDetachXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111ObjectDetachXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
        'detach#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111ObjectDetachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['detach#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111ObjectDetachXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111PolicyDetachXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/policy/detach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111PolicyDetachXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111PolicyDetachXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].policy[
        'detach#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111PolicyDetachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['detach#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111PolicyDetachXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111TypedlinkDetachXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/detach#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111TypedlinkDetachXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111TypedlinkDetachXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink[
        'detach#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111TypedlinkDetachXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['detach#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111TypedlinkDetachXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111DirectoryDisableXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/directory/disable#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111DirectoryDisableXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111DirectoryDisableXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].directory[
        'disable#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111DirectoryDisableXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['disable#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111DirectoryDisableXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111DirectoryEnableXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/directory/enable#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111DirectoryEnableXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111DirectoryEnableXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].directory[
        'enable#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111DirectoryEnableXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['enable#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111DirectoryEnableXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111SchemaGetappliedschemaMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/getappliedschema',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111SchemaGetappliedschemaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111SchemaGetappliedschemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory[
        '2017-01-11'
      ].schema.getappliedschema.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111SchemaGetappliedschema<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['getappliedschema']['post']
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
      getPostAmazonclouddirectory20170111SchemaGetappliedschemaMutationOptions<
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

export function getPostAmazonclouddirectory20170111DirectoryGetXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/directory/get#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111DirectoryGetXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111DirectoryGetXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].directory[
        'get#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111DirectoryGetXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['get#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111DirectoryGetXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111FacetXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/facet#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111FacetXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111FacetXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'][
        'facet#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111FacetXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111FacetXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111FacetXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/facet#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111FacetXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111FacetXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'][
        'facet#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111FacetXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111FacetXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111TypedlinkAttributesGetXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/attributes/get#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111TypedlinkAttributesGetXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAmazonclouddirectory20170111TypedlinkAttributesGetXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink.attributes[
        'get#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111TypedlinkAttributesGetXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['get#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111TypedlinkAttributesGetXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111ObjectAttributesGetXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/attributes/get#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111ObjectAttributesGetXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAmazonclouddirectory20170111ObjectAttributesGetXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].object.attributes[
        'get#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111ObjectAttributesGetXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes']['get#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111ObjectAttributesGetXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111ObjectInformationXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/information#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111ObjectInformationXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111ObjectInformationXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
        'information#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111ObjectInformationXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['information#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111ObjectInformationXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/json#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema[
        'json#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111SchemaJsonXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/json#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema[
        'json#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111SchemaJsonXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['json#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111SchemaJsonXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111TypedlinkFacetGetXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/facet/get#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111TypedlinkFacetGetXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111TypedlinkFacetGetXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink.facet[
        'get#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111TypedlinkFacetGetXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['get#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111TypedlinkFacetGetXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111SchemaAppliedMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/applied',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111SchemaAppliedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111SchemaAppliedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema.applied.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111SchemaApplied<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']>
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
                (typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['applied']['post']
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
    const mutationDefaults = getPostAmazonclouddirectory20170111SchemaAppliedMutationOptions<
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

export function getPostAmazonclouddirectory20170111ObjectIndicesXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/indices#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111ObjectIndicesXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111ObjectIndicesXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
        'indices#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111ObjectIndicesXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['indices#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111ObjectIndicesXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111SchemaDevelopmentMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/development',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111SchemaDevelopmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111SchemaDevelopmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory[
        '2017-01-11'
      ].schema.development.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111SchemaDevelopment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['development']['post']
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
    const mutationDefaults = getPostAmazonclouddirectory20170111SchemaDevelopmentMutationOptions<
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

export function getPostAmazonclouddirectory20170111DirectoryListMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/directory/list',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111DirectoryListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111DirectoryListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].directory.list.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111DirectoryList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']>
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
                (typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['directory']['list']['post']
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
    const mutationDefaults = getPostAmazonclouddirectory20170111DirectoryListMutationOptions<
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

export function getPostAmazonclouddirectory20170111FacetAttributesXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/facet/attributes#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111FacetAttributesXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111FacetAttributesXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].facet[
        'attributes#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111FacetAttributesXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['attributes#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111FacetAttributesXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111FacetListXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/facet/list#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111FacetListXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111FacetListXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].facet[
        'list#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111FacetListXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['facet']['list#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111FacetListXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111TypedlinkIncomingXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/incoming#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111TypedlinkIncomingXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111TypedlinkIncomingXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink[
        'incoming#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111TypedlinkIncomingXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['incoming#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111TypedlinkIncomingXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111IndexTargetsXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/index/targets#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111IndexTargetsXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111IndexTargetsXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].index[
        'targets#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111IndexTargetsXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['index']['targets#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111IndexTargetsXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111SchemaManagedMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/managed',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111SchemaManagedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111SchemaManagedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema.managed.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111SchemaManaged<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']>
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
                (typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['managed']['post']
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
    const mutationDefaults = getPostAmazonclouddirectory20170111SchemaManagedMutationOptions<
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

export function getPostAmazonclouddirectory20170111ObjectAttributesXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/attributes#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111ObjectAttributesXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111ObjectAttributesXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
        'attributes#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111ObjectAttributesXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['attributes#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111ObjectAttributesXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111ObjectChildrenXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/children#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111ObjectChildrenXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111ObjectChildrenXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
        'children#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111ObjectChildrenXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['children#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111ObjectChildrenXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111ObjectParentpathsXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/parentpaths#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111ObjectParentpathsXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111ObjectParentpathsXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
        'parentpaths#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111ObjectParentpathsXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['parentpaths#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111ObjectParentpathsXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111ObjectParentXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/parent#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111ObjectParentXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111ObjectParentXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
        'parent#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111ObjectParentXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['parent#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111ObjectParentXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111ObjectPolicyXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/policy#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111ObjectPolicyXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111ObjectPolicyXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
        'policy#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111ObjectPolicyXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['policy#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111ObjectPolicyXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111TypedlinkOutgoingXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/outgoing#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111TypedlinkOutgoingXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111TypedlinkOutgoingXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink[
        'outgoing#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111TypedlinkOutgoingXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['outgoing#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111TypedlinkOutgoingXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111PolicyAttachmentXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/policy/attachment#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111PolicyAttachmentXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111PolicyAttachmentXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].policy[
        'attachment#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111PolicyAttachmentXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['attachment#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111PolicyAttachmentXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111SchemaPublishedMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/published',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111SchemaPublishedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111SchemaPublishedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema.published.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111SchemaPublished<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']>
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
                (typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['published']['post']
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
    const mutationDefaults = getPostAmazonclouddirectory20170111SchemaPublishedMutationOptions<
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

export function getPostAmazonclouddirectory20170111TagsMutationKey() {
  return ['amazonclouddirectory', '/amazonclouddirectory/2017-01-11/tags', 'POST'] as const
}

export function getPostAmazonclouddirectory20170111TagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']>[0]
      options?: Parameters<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111TagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].tags.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111Tags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']>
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
            Awaited<ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']>[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['tags']['post']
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
    const mutationDefaults = getPostAmazonclouddirectory20170111TagsMutationOptions<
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

export function getPostAmazonclouddirectory20170111TypedlinkFacetAttributesXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/facet/attributes#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111TypedlinkFacetAttributesXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAmazonclouddirectory20170111TypedlinkFacetAttributesXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink.facet[
        'attributes#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111TypedlinkFacetAttributesXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['attributes#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111TypedlinkFacetAttributesXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111TypedlinkFacetListXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/facet/list#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111TypedlinkFacetListXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAmazonclouddirectory20170111TypedlinkFacetListXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink.facet[
        'list#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111TypedlinkFacetListXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet']['list#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111TypedlinkFacetListXAmzDataPartitionMutationOptions<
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

export function getPostAmazonclouddirectory20170111PolicyLookupXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/policy/lookup#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111PolicyLookupXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAmazonclouddirectory20170111PolicyLookupXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].policy[
        'lookup#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111PolicyLookupXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['policy']['lookup#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111PolicyLookupXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111SchemaPublishXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/publish#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111SchemaPublishXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111SchemaPublishXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema[
        'publish#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111SchemaPublishXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['publish#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111SchemaPublishXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111ObjectFacetsDeleteXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/facets/delete#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111ObjectFacetsDeleteXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111ObjectFacetsDeleteXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].object.facets[
        'delete#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111ObjectFacetsDeleteXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['facets']['delete#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111ObjectFacetsDeleteXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111TagsAddMutationKey() {
  return ['amazonclouddirectory', '/amazonclouddirectory/2017-01-11/tags/add', 'PUT'] as const
}

export function getPutAmazonclouddirectory20170111TagsAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']>[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111TagsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].tags.add.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111TagsAdd<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']>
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
              ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['tags']['add']['put']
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
    const mutationDefaults = getPutAmazonclouddirectory20170111TagsAddMutationOptions<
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

export function getPutAmazonclouddirectory20170111TagsRemoveMutationKey() {
  return ['amazonclouddirectory', '/amazonclouddirectory/2017-01-11/tags/remove', 'PUT'] as const
}

export function getPutAmazonclouddirectory20170111TagsRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111TagsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].tags.remove.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111TagsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']>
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
                (typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['tags']['remove']['put']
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
    const mutationDefaults = getPutAmazonclouddirectory20170111TagsRemoveMutationOptions<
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

export function getPostAmazonclouddirectory20170111TypedlinkAttributesUpdateXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/attributes/update#x-amz-data-partition',
    'POST',
  ] as const
}

export function getPostAmazonclouddirectory20170111TypedlinkAttributesUpdateXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAmazonclouddirectory20170111TypedlinkAttributesUpdateXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink.attributes[
        'update#x-amz-data-partition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAmazonclouddirectory20170111TypedlinkAttributesUpdateXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['attributes']['update#x-amz-data-partition']['post']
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
      getPostAmazonclouddirectory20170111TypedlinkAttributesUpdateXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111ObjectUpdateXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/object/update#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111ObjectUpdateXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111ObjectUpdateXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].object[
        'update#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111ObjectUpdateXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['object']['update#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111ObjectUpdateXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111SchemaUpdateXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/update#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111SchemaUpdateXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111SchemaUpdateXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].schema[
        'update#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111SchemaUpdateXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['update#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111SchemaUpdateXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111TypedlinkFacetXAmzDataPartitionMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/typedlink/facet#x-amz-data-partition',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111TypedlinkFacetXAmzDataPartitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
      >[0]
      options: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111TypedlinkFacetXAmzDataPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory['2017-01-11'].typedlink[
        'facet#x-amz-data-partition'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111TypedlinkFacetXAmzDataPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
            >[0]
            options: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['typedlink']['facet#x-amz-data-partition']['put']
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
      getPutAmazonclouddirectory20170111TypedlinkFacetXAmzDataPartitionMutationOptions<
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

export function getPutAmazonclouddirectory20170111SchemaUpgradeappliedMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/upgradeapplied',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111SchemaUpgradeappliedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111SchemaUpgradeappliedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory[
        '2017-01-11'
      ].schema.upgradeapplied.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111SchemaUpgradeapplied<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradeapplied']['put']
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
    const mutationDefaults = getPutAmazonclouddirectory20170111SchemaUpgradeappliedMutationOptions<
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

export function getPutAmazonclouddirectory20170111SchemaUpgradepublishedMutationKey() {
  return [
    'amazonclouddirectory',
    '/amazonclouddirectory/2017-01-11/schema/upgradepublished',
    'PUT',
  ] as const
}

export function getPutAmazonclouddirectory20170111SchemaUpgradepublishedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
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
          (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
      >[0]
      options?: Parameters<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAmazonclouddirectory20170111SchemaUpgradepublishedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.amazonclouddirectory[
        '2017-01-11'
      ].schema.upgradepublished.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAmazonclouddirectory20170111SchemaUpgradepublished<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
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
                (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
            >[0]
            options?: Parameters<
              (typeof client.amazonclouddirectory)['2017-01-11']['schema']['upgradepublished']['put']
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
      getPutAmazonclouddirectory20170111SchemaUpgradepublishedMutationOptions<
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
